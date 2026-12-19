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

var path = require( 'path' );
var fs = require( 'fs' );
var hasOwnProp = require( '@stdlib/assert/has-own-property' );
var readFileSync = require( '@stdlib/fs/read-file' ).sync;
var readJSONSync = require( '@stdlib/fs/read-json' ).sync;
var instanceOf = require( '@stdlib/assert/instance-of' );
var objectKeys = require( '@stdlib/utils/keys' );
var format = require( '@stdlib/string/format' );
var trim = require( '@stdlib/string/trim' );


// VARIABLES //

var RE_OPENBLAS_INFRA = /^(?:deps\/checksums\/openblas_[^/]+\/.+|deps\/test\/openblas\/.+|tools\/make\/lib\/install\/openblas\.mk)$/;
var RE_LOCAL = /^lib\/node_modules\/(@stdlib\/blas\/base\/[^/]+)\/(?:binding\.gyp|include\.gypi|src\/addon\.c(?:pp)?|src\/Makefile|lib\/(?:[^/]+\.)?native\.js|test\/(?:test[^/]*\.native\.js|fixtures\/.+))$/;
var RE_SKIP_DIR = /^(?:benchmark|bin|build|data|docs|etc|examples|include|lib|node_modules|scripts|src|test|wasm|_tools)$/;
var RE_TRANSITIVE = /^lib\/node_modules\/(@stdlib\/blas\/base\/[^/]+)\/(?:include|src)\/(.+)$/;
var RE_TEST_DIR = /^lib\/node_modules\/(@stdlib\/blas\/base\/[^/]+)\/test(?:\/fixtures(?:\/.*)?)?$/;
var RE_DIR = /^lib\/node_modules\/(@stdlib\/blas\/base\/[^/]+)(?:\/(?:include|lib|src)(?:\/.*)?)?$/;
var RE_EXCLUDED = /(?:^|\/)(?:_tools|benchmark|docs|examples|node_modules|wasm)(?:\/|$)/;
var RE_MANIFEST = /^lib\/node_modules\/(@stdlib\/blas\/base\/[^/]+)\/manifest\.json$/;
var BLAS_BASE_DIR = 'lib/node_modules/@stdlib/blas/base';
var BLAS_BASE_NS = '@stdlib/blas/base';
var RE_DOC = /\.(?:md|txt)$/i;
var COND = {
	'task': 'build',
	'wasm': false,
	'os': 'linux',
	'blas': 'openblas'
};


// FUNCTIONS //

/**
* Returns a boolean indicating whether a path exists and is a regular file.
*
* @private
* @param {string} p - file path
* @returns {boolean} boolean indicating whether path is a regular file
*/
function isFile( p ) {
	try {
		return fs.statSync( p ).isFile();
	} catch ( err ) { // eslint-disable-line no-unused-vars
		return false;
	}
}

/**
* Returns a boolean indicating whether a path exists and is a directory.
*
* @private
* @param {string} p - directory path
* @returns {boolean} boolean indicating whether path is a directory
*/
function isDir( p ) {
	try {
		return fs.statSync( p ).isDirectory();
	} catch ( err ) { // eslint-disable-line no-unused-vars
		return false;
	}
}

/**
* Classifies changed input paths into direct, transitive, and namespace triggers.
*
* @private
* @param {string} root - resolved repository root directory
* @param {Array<string>} inputs - list of changed paths or directories
* @returns {Object} parsed trigger sets
*/
function parseInputs( root, inputs ) {
	var namespaces;
	var transitive;
	var direct;
	var pdir;
	var raw;
	var m;
	var i;

	direct = Object.create( null );
	transitive = Object.create( null );
	namespaces = Object.create( null );
	for ( i = 0; i < inputs.length; i++ ) {
		raw = trim( inputs[ i ] ).replace( /\\/g, '/' );
		if ( !raw ) {
			continue;
		}
		if ( path.isAbsolute( raw ) ) {
			raw = path.relative( root, raw ).split( path.sep ).join( '/' );
		}
		raw = raw.replace( /^\.\//, '' ).replace( /\/+$/, '' );
		if ( RE_OPENBLAS_INFRA.test( raw ) ) {
			namespaces[ BLAS_BASE_NS + '/' ] = true;
			continue;
		}
		if ( raw.indexOf( '@stdlib/' ) === 0 ) {
			raw = 'lib/node_modules/' + raw;
		}
		if ( raw === BLAS_BASE_DIR ) {
			namespaces[ BLAS_BASE_NS + '/' ] = true;
			continue;
		}
		if (
			raw.indexOf( BLAS_BASE_DIR + '/' ) !== 0 ||
			RE_EXCLUDED.test( raw.slice( 'lib/node_modules/'.length ) )
		) {
			continue;
		}
		m = RE_LOCAL.exec( raw );
		if ( m ) {
			direct[ m[ 1 ] ] = true;
			continue;
		}
		m = RE_MANIFEST.exec( raw ) || RE_TRANSITIVE.exec( raw );
		if ( m ) {
			if ( !m[ 2 ] || !RE_DOC.test( m[ 2 ] ) ) {
				transitive[ m[ 1 ] ] = true;
			}
			continue;
		}
		if ( isDir( path.join( root, raw ) ) ) {
			m = RE_TEST_DIR.exec( raw );
			if ( m ) {
				direct[ m[ 1 ] ] = true;
				continue;
			}
			m = RE_DIR.exec( raw );
			if ( m ) {
				pdir = path.join( root, 'lib', 'node_modules', m[ 1 ] );
				if (
					isFile( path.join( pdir, 'manifest.json' ) ) ||
					isFile( path.join( pdir, 'binding.gyp' ) )
				) {
					transitive[ m[ 1 ] ] = true;
				} else {
					namespaces[ m[ 1 ] + '/' ] = true;
				}
			}
		}
	}
	return {
		'direct': direct,
		'transitive': transitive,
		'namespaces': namespaces
	};
}

/**
* Records reverse `manifest.json` dependencies for the first matching Linux `openblas` build configuration.
*
* @private
* @param {string} dir - package directory path
* @param {string} pkg - canonical package name
* @param {Object} state - traversal state
* @throws {Error} unable to parse `manifest.json`
*/
function recordManifestDeps( dir, pkg, state ) {
	var optKeys;
	var srcOpts;
	var confs;
	var mpath;
	var match;
	var data;
	var deps;
	var opts;
	var key;
	var c;
	var k;
	var n;

	mpath = path.join( dir, 'manifest.json' );
	data = readJSONSync( mpath );
	if ( instanceOf( data, Error ) ) {
		throw new Error( format( 'Failed to parse %s: %s', mpath, data.message ) );
	}

	// Match manifest condition resolution in `@stdlib/utils/library-manifest/lib/main.js`:
	opts = {};
	srcOpts = data.options || {};
	optKeys = objectKeys( srcOpts );
	for ( k = 0; k < optKeys.length; k++ ) {
		key = optKeys[ k ];
		opts[ key ] = srcOpts[ key ];
		if ( hasOwnProp( COND, key ) ) {
			opts[ key ] = COND[ key ];
		}
	}
	confs = data.confs || [];
	for ( k = 0; k < confs.length; k++ ) {
		c = confs[ k ];
		match = true;
		for ( n = 0; n < optKeys.length; n++ ) {
			key = optKeys[ n ];
			if ( !hasOwnProp( c, key ) || c[ key ] !== opts[ key ] ) {
				match = false;
				break;
			}
		}
		if ( match ) {
			deps = c.dependencies || [];
			for ( n = 0; n < deps.length; n++ ) {
				if ( !state.revDeps[ deps[ n ] ] ) {
					state.revDeps[ deps[ n ] ] = [];
				}
				state.revDeps[ deps[ n ] ].push( pkg );
			}
			if ( hasOwnProp( srcOpts, 'blas' ) && c.blas === COND.blas ) {
				state.openblasManifests[ pkg ] = true;
			}
			break;
		}
	}
}

/**
* Recursively walks `@stdlib/blas/base` to index Linux `openblas` native add-ons and reverse `manifest.json` dependencies.
*
* @private
* @param {string} dir - current directory path
* @param {string} pkg - canonical package prefix
* @param {Object} state - traversal state
*/
function walk( dir, pkg, state ) {
	var entries;
	var hasGyp;
	var hasMan;
	var hasPkg;
	var ent;
	var sub;
	var j;

	// Replace with `@stdlib/fs/read-dir` once it supports the `withFileTypes` option:
	entries = fs.readdirSync( dir, { // eslint-disable-line no-restricted-syntax
		'withFileTypes': true
	});
	hasPkg = false;
	hasGyp = false;
	hasMan = false;
	sub = [];
	for ( j = 0; j < entries.length; j++ ) {
		ent = entries[ j ];
		if ( ent.isDirectory() ) {
			if ( !RE_SKIP_DIR.test( ent.name ) && ent.name.charAt( 0 ) !== '.' ) {
				sub.push( ent.name );
			}
		} else if ( ent.isFile() ) {
			if ( ent.name === 'package.json' ) {
				hasPkg = true;
			} else if ( ent.name === 'binding.gyp' ) {
				hasGyp = true;
			} else if ( ent.name === 'manifest.json' ) {
				hasMan = true;
			}
		}
	}
	if ( hasMan ) {
		state.manifests[ pkg ] = true;
		recordManifestDeps( dir, pkg, state );
	}

	// Match standard add-on package detection in `@stdlib/_tools/pkgs/addons/lib/sync.js`:
	if (
		state.openblasManifests[ pkg ] && hasPkg && hasGyp && isFile( path.join( dir, 'src', 'Makefile' ) ) &&
		( isFile( path.join( dir, 'src', 'addon.c' ) ) || isFile( path.join( dir, 'src', 'addon.cpp' ) ) )
	) {
		state.openblasAddons[ pkg ] = true;
	}
	for ( j = 0; j < sub.length; j++ ) {
		walk( path.join( dir, sub[ j ] ), pkg + '/' + sub[ j ], state );
	}
}

/**
* Resolves sorted unique affected Linux `openblas` native add-on package names.
*
* @private
* @param {string} rootDir - repository root directory
* @param {string} inputFile - path to newline-delimited changed file list
* @throws {Error} unable to read input file
* @returns {Array<string>} sorted unique affected `openblas` add-on package names
*/
function resolveAffected( rootDir, inputFile ) {
	var visited;
	var parsed;
	var nsList;
	var queue;
	var state;
	var list;
	var root;
	var raw;
	var out;
	var i;
	var j;

	root = path.resolve( rootDir );
	raw = readFileSync( inputFile, 'utf8' );
	if ( instanceOf( raw, Error ) ) {
		throw raw;
	}
	parsed = parseInputs( root, raw.split( /\r?\n/ ) );
	nsList = objectKeys( parsed.namespaces );
	if (
		objectKeys( parsed.direct ).length === 0 &&
		objectKeys( parsed.transitive ).length === 0 && nsList.length === 0
	) {
		return [];
	}
	state = {
		'openblasManifests': Object.create( null ),
		'openblasAddons': Object.create( null ),
		'manifests': Object.create( null ),
		'revDeps': Object.create( null )
	};
	walk( path.join( root, 'lib', 'node_modules', '@stdlib', 'blas', 'base' ), BLAS_BASE_NS, state );
	if ( nsList.length > 0 ) {
		list = objectKeys( state.manifests );
		list = list.concat( objectKeys( state.openblasAddons ) );
		for ( i = 0; i < nsList.length; i++ ) {
			for ( j = 0; j < list.length; j++ ) {
				if ( list[ j ].indexOf( nsList[ i ] ) === 0 ) {
					parsed.transitive[ list[ j ] ] = true;
				}
			}
		}
	}
	queue = objectKeys( parsed.transitive );
	visited = Object.create( null );
	for ( i = 0; i < queue.length; i++ ) {
		visited[ queue[ i ] ] = true;
	}
	for ( i = 0; i < queue.length; i++ ) {
		list = state.revDeps[ queue[ i ] ];
		if ( list ) {
			for ( j = 0; j < list.length; j++ ) {
				if ( !visited[ list[ j ] ] ) {
					visited[ list[ j ] ] = true;
					queue.push( list[ j ] );
				}
			}
		}
	}
	list = objectKeys( parsed.direct );
	for ( i = 0; i < list.length; i++ ) {
		visited[ list[ i ] ] = true;
	}
	list = objectKeys( visited );
	out = [];
	for ( i = 0; i < list.length; i++ ) {
		if ( state.openblasAddons[ list[ i ] ] ) {
			out.push( list[ i ] );
		}
	}
	out.sort();
	return out;
}


// MAIN //

/**
* Main execution sequence.
*
* @private
* @throws {Error} invalid command-line arguments
*/
function main() {
	var out;

	if ( process.argv.length < 4 || !process.argv[ 2 ] || !process.argv[ 3 ] ) {
		throw new Error( 'Usage: node resolve_affected_addons.js <root> <input_file>' );
	}
	out = resolveAffected( process.argv[ 2 ], process.argv[ 3 ] );
	if ( out.length > 0 ) {
		process.stdout.write( out.join( '\n' ) + '\n' );
	}
}

main();
