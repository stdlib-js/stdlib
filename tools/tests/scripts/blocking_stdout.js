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

/* eslint-disable no-underscore-dangle */

'use strict';

// VARIABLES //

var handle = process.stdout._handle;


// MAIN //

// `tape` writes the TAP plan from a process `exit` listener and then calls `process.exit()`. When `stdout` is a full non-blocking pipe, the plan is queued and subsequently discarded, causing TAP reporters to report a failure for a passing test file. Making `stdout` blocking ensures that all TAP output is written before exiting.
if ( handle && typeof handle.setBlocking === 'function' ) {
	handle.setBlocking( true );
}
