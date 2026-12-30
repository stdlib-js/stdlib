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

/* eslint-disable n/no-sync */

'use strict';

// MODULES //

var execFileSync = require( 'child_process' ).execFileSync;
var constants = require( 'os' ).constants; // eslint-disable-line n/no-unsupported-features/node-builtins
var statSync = require( 'fs' ).statSync;
var path = require( 'path' );
var ARGV = require( '@stdlib/process/argv' );
var isFunction = require( '@stdlib/assert/is-function' );
var isObject = require( '@stdlib/assert/is-object' );
var format = require( '@stdlib/string/format' );


// VARIABLES //

var RE_OPENBLAS_NEEDED = /\(NEEDED\)\s+Shared library:\s+\[libopenblas[^\]]*\.so[^\]]*\]/;


// FUNCTIONS //

/**
* Returns a boolean indicating whether a path exists and is a regular file.
*
* @private
* @param {string} p - file path
* @returns {boolean} boolean indicating whether path is a regular file
*/
function isFile( p ) { // TODO: consider replacing with `@stdlib/assert/is-file`
	try {
		return statSync( p ).isFile();
	} catch ( err ) { // eslint-disable-line no-unused-vars
		return false;
	}
}

/**
* Verifies that a compiled native add-on exists, links against `libopenblas`, resolves all symbols eagerly via `RTLD_NOW`, and loads via `lib/native.js`.
*
* @private
* @param {string} root - repository root directory
* @param {string} pkg - canonical package name
* @throws {Error} compiled add-on missing, not linked to `libopenblas`, unresolved symbols, missing wrapper, or invalid export
*/
function verifyAddon( root, pkg ) {
	var nativePath;
	var addonPath;
	var nativeExp;
	var dynInfo;
	var pkgDir;
	var mod;

	pkgDir = path.join( path.resolve( root ), 'lib', 'node_modules', pkg );
	addonPath = path.join( pkgDir, 'src', 'addon.node' );
	nativePath = path.join( pkgDir, 'lib', 'native.js' );

	if ( !isFile( addonPath ) ) {
		throw new Error( format( 'Compiled native add-on not found: %s', addonPath ) );
	}
	dynInfo = execFileSync( 'readelf', [ '-d', addonPath ], {
		'encoding': 'utf8'
	});
	if ( !RE_OPENBLAS_NEEDED.test( dynInfo ) ) {
		throw new Error( format( 'Compiled native add-on is not linked against `libopenblas` (`DT_NEEDED`): %s', addonPath ) );
	}
	mod = {
		'exports': {}
	};
	process.dlopen( mod, addonPath, constants.dlopen.RTLD_NOW );
	if ( !mod.exports || ( !isFunction( mod.exports ) && !isObject( mod.exports ) ) ) {
		throw new Error( format( 'Unexpected addon.node export type: %s', typeof mod.exports ) );
	}
	if ( !isFile( nativePath ) ) {
		throw new Error( format( 'Missing lib/native.js wrapper: %s', nativePath ) );
	}
	nativeExp = require( nativePath ); // eslint-disable-line stdlib/no-dynamic-require
	if ( !nativeExp || ( !isFunction( nativeExp ) && !isObject( nativeExp ) ) ) {
		throw new Error( format( 'Unexpected lib/native.js export type: %s', typeof nativeExp ) );
	}
}


// MAIN //

/**
* Main execution sequence.
*
* @private
* @throws {Error} invalid command-line arguments
*/
function main() {
	if ( ARGV.length < 4 || !ARGV[ 2 ] || !ARGV[ 3 ] ) {
		throw new Error( 'Usage: node verify_addon.js <root> <@stdlib/package>' );
	}
	verifyAddon( ARGV[ 2 ], ARGV[ 3 ] );
}

main();
