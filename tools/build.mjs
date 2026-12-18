import { transformAsync } from '@babel/core';
import { execFileSync } from 'node:child_process';
import { createRequire } from 'node:module';
import { copyFileSync, lstatSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { basename, dirname, join, resolve } from 'node:path';

const require = createRequire(import.meta.url);
const root = resolve(import.meta.dirname, '..');
const source = join(root, 'src');
const output = join(root, 'lib');
const formats = [ 'commonjs', 'module' ];
const excluded = new Set([ '__tests__', '__fixtures__', '__mocks__' ]);

function checkDirectory(dir) {
    const stat = lstatSync(dir, { throwIfNoEntry: false });
    if (stat && !stat.isDirectory()) {
        throw new Error('Expected a directory without symlinks at ' + dir);
    }
}

function inputs(relative = '') {
    return readdirSync(join(source, relative), { withFileTypes: true }).flatMap(entry => {
        const name = join(relative, entry.name);
        if (entry.isSymbolicLink()) {
            throw new Error('Symlink in source tree at ' + name);
        }
        if (entry.name.startsWith('.') || excluded.has(entry.name)) {
            return [];
        }
        return entry.isDirectory() ? inputs(name) : [ name ];
    });
}

// Keep the published browser targets and class field initialization order.
const targets = {
    browsers: [
        '>1%', 'last 2 chrome versions', 'last 2 edge versions', 'last 2 firefox versions',
        'last 2 safari versions', 'not dead', 'not ie <= 11', 'not op_mini all',
        'not android <= 4.4', 'not samsung <= 4'
    ],
    node: '10'
};

async function compile(file, format) {
    const filename = join(source, file);
    const destination = join(output, format, file.replace(/\.[jt]sx?$/, '.js'));
    mkdirSync(dirname(destination), { recursive: true });

    if (!/\.[jt]sx?$/.test(file)) {
        copyFileSync(filename, destination);
        return;
    }

    const modules = format === 'commonjs' ? 'commonjs' : false;
    const { code, map } = await transformAsync(readFileSync(filename, 'utf8'), {
        cwd: root,
        filename,
        babelrc: false,
        configFile: false,
        sourceMaps: true,
        presets: [
            [ require.resolve('@babel/preset-env'), { targets, modules, useBuiltIns: false } ],
            require.resolve('@babel/preset-react'),
            require.resolve('@babel/preset-typescript'),
            require.resolve('@babel/preset-flow')
        ],
        plugins: [ require.resolve('@babel/plugin-transform-class-properties') ]
    });
    writeFileSync(destination + '.map', JSON.stringify(map));
    writeFileSync(destination, code + '\n//# sourceMappingURL=' + basename(destination) + '.map');
}

checkDirectory(source);
const files = inputs();
const trees = [ ...formats, 'typescript' ].map(name => join(output, name));
checkDirectory(output);
trees.forEach(checkDirectory);
for (const tree of trees) {
    rmSync(tree, { recursive: true, force: true });
}

for (const file of files) {
    if (file.endsWith('.d.ts')) {
        // tsc does not emit declaration inputs, including the vendored EventTarget types.
        const destination = join(output, 'typescript', file);
        mkdirSync(dirname(destination), { recursive: true });
        copyFileSync(join(source, file), destination);
    } else {
        for (const format of formats) {
            await compile(file, format);
        }
    }
}

execFileSync(process.execPath, [
    require.resolve('typescript/bin/tsc'), '--project', 'tsconfig.build.json',
    '--declaration', '--emitDeclarationOnly', '--outDir', join(output, 'typescript')
], { cwd: root, stdio: 'inherit' });
