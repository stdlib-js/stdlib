/**
* @license Apache-2.0
*
* Copyright (c) 2026 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/

'use strict';

/* eslint-disable no-restricted-syntax, n/no-sync -- The standalone scaffolding script uses synchronous Node filesystem operations. */

var fs = require( 'fs' );
var path = require( 'path' );
var format = require( 'util' ).format;

var root = path.resolve( __dirname, '../..' );
var packages = path.join( root, 'lib/node_modules/@stdlib' );
var pkgName = process.argv[2];
var force = process.argv[3] === '1';
var dir;
var outputs;
var manifest;
var own;
var tasks;
var i;

if ( !pkgName || pkgName.split( '/' ).some( function invalid( s ) {
	return !s || s === '.' || s === '..';
}) || !/^[a-zA-Z0-9_/-]+$/.test( pkgName ) ) {
	throw new Error( 'Expected a stdlib package path.' );
}
dir = path.join( packages, pkgName );
if ( !fs.existsSync( path.join( dir, 'package.json' ) ) ) {
	throw new Error( format( 'Package does not exist: %s', pkgName ) );
}
own = '@stdlib/'+pkgName;
outputs = [ 'manifest.json', 'include.gypi', 'binding.gyp' ];
outputs.forEach( function check( file ) {
	if ( !force && fs.existsSync( path.join( dir, file ) ) ) {
		throw new Error( format( 'Refusing to replace %s without MANIFEST_FORCE=1.', file ) );
	}
});
manifest = {
	'options': {
		'task': 'build',
		'wasm': false
	},
	'fields': [
		{
			'field': 'src',
			'resolve': true,
			'relative': true
		},
		{
			'field': 'include',
			'resolve': true,
			'relative': true
		},
		{
			'field': 'libraries',
			'resolve': false,
			'relative': false
		},
		{
			'field': 'libpath',
			'resolve': true,
			'relative': false
		}
	],
	'confs': []
};
tasks = [ 'build', 'benchmark', 'examples' ];
for ( i = 0; i < tasks.length; i++ ) {
	addTask( tasks[i] );
}
outputs.forEach( function write( file ) {
	var content;
	if ( file === 'manifest.json' ) {
		content = JSON.stringify( manifest, null, 2 )+'\n';
	} else {
		content = fs.readFileSync( path.join( root, 'tools/make/lib/scaffold/templates', file ) );
	}
	fs.writeFileSync( path.join( dir, file ), content );
});

/**
* Adds a build configuration with the package's source dependencies.
*
* @private
* @param {string} task - build task
*/
function addTask( task ) {
	var headers = collect( path.join( dir, 'include' ) );
	var files = [];
	var extra = ( task === 'build' ) ? [ path.join( dir, 'src/addon.c' ) ] : collect( path.join( dir, task ) );
	var deps = {};
	var src = collect( path.join( dir, 'src' ) ).filter( function source( file ) {
		return /\.c$/.test( file ) && path.basename( file ) !== 'addon.c';
	});
	files = src.concat( headers, extra );
	files.forEach( function scan( file ) {
		var content;
		var dep;
		var re = /#\s*include\s*[<"]stdlib\/([^>"]+)\.h[>"]/g;
		var m;
		if ( !fs.existsSync( file ) || !/\.[ch]$/.test( file ) ) {
			return;
		}
		content = fs.readFileSync( file, 'utf8' );
		m = re.exec( content );
		while ( m !== null ) {
			dep = '@stdlib/'+m[1];
			if ( dep !== own && fs.existsSync( path.join( packages, m[1], 'package.json' ) ) ) {
				deps[dep] = true;
			}
			m = re.exec( content );
		}
	});
	manifest.confs.push({
		'task': task,
		'wasm': false,
		'src': src.map( function relative( file ) {
			return './'+path.relative( dir, file ).split( path.sep ).join( '/' );
		}),
		'include': ( fs.existsSync( path.join( dir, 'include' ) ) ) ? [ './include' ] : [],
		'libraries': [],
		'libpath': [],
		'dependencies': Object.keys( deps ).sort()
	});
}

/**
* Collects files recursively from a directory.
*
* @private
* @param {string} dir - directory
* @returns {Array} file paths
*/
function collect( dir ) {
	var out = [];
	if ( !fs.existsSync( dir ) ) {
		return out;
	}
	fs.readdirSync( dir ).sort().forEach( function visit( pkgName ) {
		var file = path.join( dir, pkgName );
		var stat = fs.lstatSync( file );
		if ( stat.isDirectory() ) {
			out = out.concat( collect( file ) );
		} else if ( stat.isFile() ) {
			out.push( file );
		}
	});
	return out;
}
