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

#include "TODO.h"
#include <stdlib.h>
#include <stdio.h>
#include <math.h>
#include <time.h>
#include <sys/time.h>

#define NAME "TODO"
#define ITERATIONS 10000000
#define REPEATS 3
#define MIN 1
#define MAX 6

/**
* Define prototypes for local functions.
*/
static void print_version( void );
static void print_summary( const int total, const int passing, const int failed );
static void print_results( const int iterations, const double elapsed );
static double tic( void );
static double random_uniform( const double min, const double max );
static int benchmark( const int iterations, const int len, double *elapsed, const char **msg );

/**
* Prints the TAP version.
*/
static void print_version( void ) {
	printf( "TAP version 13\n" );
}

/**
* Prints the TAP summary.
*
* @param total     total number of tests
* @param passing   total number of passing tests
* @param failed    total number of failed tests
*/
static void print_summary( const int total, const int passing, const int failed ) {
	printf( "#\n" );
	printf( "1..%d\n", total ); // TAP plan
	printf( "# total %d\n", total );
	printf( "# pass  %d\n", passing );
	printf( "# fail  %d\n", failed );
	printf( "#\n" );
	if ( failed > 0 ) {
		printf( "# not ok\n" );
	} else {
		printf( "# ok\n" );
	}
}

/**
* Prints benchmarks results.
*
* @param iterations   number of iterations
* @param elapsed      elapsed time in seconds
*/
static void print_results( const int iterations, const double elapsed ) {
	double rate = (double)iterations / elapsed;
	printf( "  ---\n" );
	printf( "  iterations: %d\n", iterations );
	printf( "  elapsed: %0.9f\n", elapsed );
	printf( "  rate: %0.9f\n", rate );
	printf( "  ...\n" );
}

/**
* Returns a clock time.
*
* @return clock time
*/
static double tic( void ) {
	struct timeval now;
	gettimeofday( &now, NULL );
	return (double)now.tv_sec + (double)now.tv_usec/1.0e6;
}

/**
* Generates a random number on the interval [min,max).
*
* @param min    minimum value (inclusive)
* @param max    maximum value (exclusive)
* @return       random number
*/
static double random_uniform( const double min, const double max ) {
	double v = (double)rand() / ( (double)RAND_MAX + 1.0 );
	return min + ( v*(max-min) );
}

/**
* Runs a benchmark.
*
* @param iterations   number of iterations
* @param len          array length
* @param elapsed      pointer for storing the elapsed time in seconds
* @param msg          pointer for storing an error message
* @return             status code
*/
static int benchmark( const int iterations, const int len, double *elapsed, const char **msg ) {
	double *x;
	double y;
	double t;
	int i;

	x = (double *) malloc( len * sizeof( double ) );
	for ( i = 0; i < len; i++ ) {
		x[ i ] = random_uniform( -10000.0, 10000.0 );
	}
	t = tic();
	for ( i = 0; i < iterations; i++ ) {
		y = TODO( x );
		if ( TODO ) {
			*msg = "unexpected return value\n";
			free( x );
			return 1;
		}
	}
	*elapsed = tic() - t;
	if ( TODO ) {
		*msg = "unexpected return value\n";
		free( x );
		return 1;
	}
	free( x );
	return 0;
}

/**
* Main execution sequence.
*/
int main( void ) {
	const char *msg;
	double elapsed;
	int failures;
	int status;
	int count;
	int iter;
	int len;
	int i;
	int j;

	// Use the current time to seed the random number generator:
	srand( time( NULL ) );

	print_version();
	count = 0;
	failures = 0;
	for ( i = MIN; i <= MAX; i++ ) {
		len = pow( 10, i );
		iter = ITERATIONS / pow( 10, i-1 );
		for ( j = 0; j < REPEATS; j++ ) {
			count += 1;
			printf( "# c::native::%s:len=%d\n", NAME, len );
			status = benchmark( iter, len, &elapsed, &msg );
			if ( status > 0 ) {
				failures += 1;
				printf( "not ok %d %s", count, msg );
			} else {
				print_results( iter, elapsed );
				printf( "ok %d benchmark finished\n", count );
			}
		}
	}
	print_summary( count, count-failures, failures );
}
