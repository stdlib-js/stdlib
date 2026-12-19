#/
# @license Apache-2.0
#
# Copyright (c) 2017 The Stdlib Authors.
#
# Licensed under the Apache License, Version 2.0 (the "License");
# you may not use this file except in compliance with the License.
# You may obtain a copy of the License at
#
#    http://www.apache.org/licenses/LICENSE-2.0
#
# Unless required by applicable law or agreed to in writing, software
# distributed under the License is distributed on an "AS IS" BASIS,
# WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
# See the License for the specific language governing permissions and
# limitations under the License.
#/

# VARIABLES #

# Define the path of the executable for [node-gyp][1].
#
# [1]: https://github.com/nodejs/node-gyp
NODE_GYP ?= $(BIN_DIR)/node-gyp

# Define command-line options when invoking node-gyp.
NODE_GYP_FLAGS ?=

# Define additional C compiler flags to use when building add-ons.
#
# ## Notes
#
# -   Native add-ons read `CFLAGS` from the environment during `node-gyp rebuild`. When set, this variable is passed as `CFLAGS`, replacing any value inherited from the environment.
# -   Fortran add-ons ignore `CFLAGS`, as their compiler flags are set in each `binding.gyp`.
#
# @example
# make install-node-addons NODE_ADDONS_CFLAGS="-ffp-contract=off"
NODE_ADDONS_CFLAGS ?=

# Define additional C++ compiler flags to use when building add-ons.
NODE_ADDONS_CXXFLAGS ?= $(NODE_ADDONS_CFLAGS)

# Define environment variables to pass to node-gyp:
node_addons_build_env := \
	$(if $(strip $(NODE_ADDONS_CFLAGS)),CFLAGS="$(NODE_ADDONS_CFLAGS)") \
	$(if $(strip $(NODE_ADDONS_CXXFLAGS)),CXXFLAGS="$(NODE_ADDONS_CXXFLAGS)")

# Define GYP "defines":
ifndef NODE_GYP_DEFINES
	NODE_GYP_DEFINES := fortran_compiler=$(FC)
ifneq (, $(BLAS))
	NODE_GYP_DEFINES += blas=$(BLAS)
ifdef BLAS_DIR
	NODE_GYP_DEFINES += blas_dir=$(BLAS_DIR)
endif
endif
endif

# Define an add-on package pattern filter:
ifndef NODE_ADDONS_PATTERN
	node_addons_pattern := **/package.json
else
	node_addons_pattern := "**/$(NODE_ADDONS_PATTERN)/**/package.json"
endif

# Define command-line flags when listing add-ons:
install_node_addons_list_addons_flags := "--pattern $(node_addons_pattern)"

# Define a list of add-on package names or directories:
NODE_ADDONS_PACKAGES ?=


# RULES #

#/
# Installs Node.js native add-ons.
#
# ## Notes
#
# -   When `FAST_FAIL` is `0`, if unable to install a native add-on, the recipe prints an error message and proceeds to try installing the next add-on.
#
# @param {integer} [FAST_FAIL] - flag indicating whether to immediately exit if unable to install a native add-on (default: 1)
#
# @example
# make install-node-addons
#
# @example
# FAST_FAIL=0 make install-node-addons
#
# @example
# FAST_FAIL=1 make install-node-addons
#/
install-node-addons: $(NODE_MODULES)
ifeq ($(FAIL_FAST), true)
	$(QUIET) $(MAKE) LIST_PKGS_ADDONS_FLAGS=$(install_node_addons_list_addons_flags) -f $(this_file) list-pkgs-addons | while read -r pkg; do \
		if echo "$$pkg" | grep -v '^\/.*\|^[a-zA-Z]:.*' >/dev/null; then \
			continue; \
		fi; \
		echo ''; \
		echo "Building add-on: $$pkg"; \
		cd $$pkg && \
			MAKEFLAGS= \
			NODE_PATH="$(NODE_PATH)" \
			GYP_DEFINES="$(NODE_GYP_DEFINES)" \
			$(node_addons_build_env) \
			$(NODE_GYP) $(NODE_GYP_FLAGS) rebuild \
		|| { echo "Error: failed to build add-on: $$pkg"; exit 1; } \
	done
else
	$(QUIET) $(MAKE) LIST_PKGS_ADDONS_FLAGS=$(install_node_addons_list_addons_flags) -f $(this_file) list-pkgs-addons | while read -r pkg; do \
		if echo "$$pkg" | grep -v '^\/.*\|^[a-zA-Z]:.*' >/dev/null; then \
			continue; \
		fi; \
		echo ''; \
		echo "Building add-on: $$pkg"; \
		cd $$pkg && \
			MAKEFLAGS= \
			NODE_PATH="$(NODE_PATH)" \
			GYP_DEFINES="$(NODE_GYP_DEFINES)" \
			$(node_addons_build_env) \
			$(NODE_GYP) $(NODE_GYP_FLAGS) rebuild \
		|| { echo "Error: failed to build add-on: $$pkg"; exit 0; } \
	done
endif

.PHONY: install-node-addons

#/
# Removes all compiled and generated files for Node.js native add-ons.
#
# ## Notes
#
# -   When `FAST_FAIL` is `0`, if unable to clean a native add-on, the recipe prints an error message and proceeds to try cleaning the next add-on.
#
# @param {integer} [FAST_FAIL] - flag indicating whether to immediately exit if unable to clean a native add-on (default: 1)
#
# @example
# make clean-node-addons
#
# @example
# FAST_FAIL=0 make clean-node-addons
#
# @example
# FAST_FAIL=1 make clean-node-addons
#/
clean-node-addons: $(NODE_MODULES)
ifeq ($(FAIL_FAST), true)
	$(QUIET) $(MAKE) LIST_PKGS_ADDONS_FLAGS=$(install_node_addons_list_addons_flags) -f $(this_file) list-pkgs-addons | while read -r pkg; do \
		if echo "$$pkg" | grep -v '^\/.*\|^[a-zA-Z]:.*' >/dev/null; then \
			continue; \
		fi; \
		echo ''; \
		echo "Cleaning add-on: $$pkg"; \
		cd $$pkg/src && $(MAKE) clean && \
		cd $$pkg && $(NODE_GYP) clean \
		|| { echo "Error: failed to clean add-on: $$pkg"; exit 1; } \
	done
else
	$(QUIET) $(MAKE) LIST_PKGS_ADDONS_FLAGS=$(install_node_addons_list_addons_flags) -f $(this_file) list-pkgs-addons | while read -r pkg; do \
		if echo "$$pkg" | grep -v '^\/.*\|^[a-zA-Z]:.*' >/dev/null; then \
			continue; \
		fi; \
		echo ''; \
		echo "Cleaning add-on: $$pkg"; \
		cd $$pkg/src && $(MAKE) clean && \
		cd $$pkg && $(NODE_GYP) clean \
		|| { echo "Error: failed to clean add-on: $$pkg"; exit 0; } \
	done
endif

.PHONY: clean-node-addons

#/
# Cleans and installs Node.js native add-ons.
#
# ## Notes
#
# -   When `FAST_FAIL` is `0`, if unable to rebuild a native add-on, the recipe prints an error message and proceeds to try rebuilding the next add-on.
#
# @param {integer} [FAST_FAIL] - flag indicating whether to immediately exit if unable to rebuild a native add-on (default: 1)
#
# @example
# make rebuild-node-addons
#
# @example
# FAST_FAIL=0 make rebuild-node-addons
#
# @example
# FAST_FAIL=1 make rebuild-node-addons
#/
rebuild-node-addons: $(NODE_MODULES)
ifeq ($(FAIL_FAST), true)
	$(QUIET) $(MAKE) LIST_PKGS_ADDONS_FLAGS=$(install_node_addons_list_addons_flags) -f $(this_file) list-pkgs-addons | while read -r pkg; do \
		if echo "$$pkg" | grep -v '^\/.*\|^[a-zA-Z]:.*' >/dev/null; then \
			continue; \
		fi; \
		echo ''; \
		echo "Rebuilding add-on: $$pkg"; \
		( cd "$$pkg" && \
			( cd src && MAKEFLAGS= $(MAKE) clean ) && \
			MAKEFLAGS= \
			NODE_PATH="$(NODE_PATH)" \
			GYP_DEFINES="$(NODE_GYP_DEFINES)" \
			$(NODE_GYP) $(NODE_GYP_FLAGS) rebuild ) \
		|| { echo "Error: failed to rebuild add-on: $$pkg"; exit 1; }; \
	done
else
	$(QUIET) $(MAKE) LIST_PKGS_ADDONS_FLAGS=$(install_node_addons_list_addons_flags) -f $(this_file) list-pkgs-addons | { \
		status=0; \
		while read -r pkg; do \
			if echo "$$pkg" | grep -v '^\/.*\|^[a-zA-Z]:.*' >/dev/null; then \
				continue; \
			fi; \
			echo ''; \
			echo "Rebuilding add-on: $$pkg"; \
			if ! ( cd "$$pkg" && \
				( cd src && MAKEFLAGS= $(MAKE) clean ) && \
				MAKEFLAGS= \
				NODE_PATH="$(NODE_PATH)" \
				GYP_DEFINES="$(NODE_GYP_DEFINES)" \
				$(NODE_GYP) $(NODE_GYP_FLAGS) rebuild ); then \
				echo "Error: failed to rebuild add-on: $$pkg"; \
				status=1; \
			fi; \
		done; \
		exit $$status; \
	}
endif

.PHONY: rebuild-node-addons

#/
# Installs a specified list of Node.js native add-on packages.
#
# ## Notes
#
# -   When `FAST_FAIL` is `0`, if unable to install a native add-on, the recipe prints an error message and proceeds to try installing the next add-on.
#
# @param {string} NODE_ADDONS_PACKAGES - list of add-on package names or directories
# @param {integer} [FAST_FAIL] - flag indicating whether to immediately exit if unable to install a native add-on (default: 1)
#
# @example
# make install-node-addons-packages NODE_ADDONS_PACKAGES='@stdlib/blas/base/ddot @stdlib/math/base/assert/is-nan'
#/
install-node-addons-packages: $(NODE_MODULES)
ifeq ($(FAIL_FAST), true)
	$(QUIET) for pkg in $(NODE_ADDONS_PACKAGES); do \
		case "$$pkg" in /*|[a-zA-Z]:*) dir="$$pkg" ;; *) dir="$(SRC_DIR)/$$pkg" ;; esac; \
		echo ''; \
		echo "Building add-on: $$dir"; \
		( cd "$$dir" && \
			MAKEFLAGS= \
			NODE_PATH="$(NODE_PATH)" \
			GYP_DEFINES="$(NODE_GYP_DEFINES)" \
			$(NODE_GYP) $(NODE_GYP_FLAGS) rebuild ) \
		|| { echo "Error: failed to build add-on: $$dir"; exit 1; }; \
	done
else
	$(QUIET) status=0; \
	for pkg in $(NODE_ADDONS_PACKAGES); do \
		case "$$pkg" in /*|[a-zA-Z]:*) dir="$$pkg" ;; *) dir="$(SRC_DIR)/$$pkg" ;; esac; \
		echo ''; \
		echo "Building add-on: $$dir"; \
		if ! ( cd "$$dir" && \
			MAKEFLAGS= \
			NODE_PATH="$(NODE_PATH)" \
			GYP_DEFINES="$(NODE_GYP_DEFINES)" \
			$(NODE_GYP) $(NODE_GYP_FLAGS) rebuild ); then \
			echo "Error: failed to build add-on: $$dir"; \
			status=1; \
		fi; \
	done; \
	exit $$status;
endif

.PHONY: install-node-addons-packages

#/
# Removes compiled and generated files for a specified list of Node.js native add-on packages.
#
# ## Notes
#
# -   When `FAST_FAIL` is `0`, if unable to clean a native add-on, the recipe prints an error message and proceeds to try cleaning the next add-on.
#
# @param {string} NODE_ADDONS_PACKAGES - list of add-on package names or directories
# @param {integer} [FAST_FAIL] - flag indicating whether to immediately exit if unable to clean a native add-on (default: 1)
#
# @example
# make clean-node-addons-packages NODE_ADDONS_PACKAGES='@stdlib/blas/base/ddot @stdlib/math/base/assert/is-nan'
#/
clean-node-addons-packages: $(NODE_MODULES)
ifeq ($(FAIL_FAST), true)
	$(QUIET) for pkg in $(NODE_ADDONS_PACKAGES); do \
		case "$$pkg" in /*|[a-zA-Z]:*) dir="$$pkg" ;; *) dir="$(SRC_DIR)/$$pkg" ;; esac; \
		echo ''; \
		echo "Cleaning add-on: $$dir"; \
		( cd "$$dir" && \
			( cd src && MAKEFLAGS= $(MAKE) clean ) && \
			MAKEFLAGS= $(NODE_GYP) clean ) \
		|| { echo "Error: failed to clean add-on: $$dir"; exit 1; }; \
	done
else
	$(QUIET) status=0; \
	for pkg in $(NODE_ADDONS_PACKAGES); do \
		case "$$pkg" in /*|[a-zA-Z]:*) dir="$$pkg" ;; *) dir="$(SRC_DIR)/$$pkg" ;; esac; \
		echo ''; \
		echo "Cleaning add-on: $$dir"; \
		if ! ( cd "$$dir" && \
			( cd src && MAKEFLAGS= $(MAKE) clean ) && \
			MAKEFLAGS= $(NODE_GYP) clean ); then \
			echo "Error: failed to clean add-on: $$dir"; \
			status=1; \
		fi; \
	done; \
	exit $$status;
endif

.PHONY: clean-node-addons-packages

#/
# Cleans and installs a specified list of Node.js native add-on packages.
#
# ## Notes
#
# -   When `FAST_FAIL` is `0`, if unable to rebuild a native add-on, the recipe prints an error message and proceeds to try rebuilding the next add-on.
#
# @param {string} NODE_ADDONS_PACKAGES - list of add-on package names or directories
# @param {integer} [FAST_FAIL] - flag indicating whether to immediately exit if unable to rebuild a native add-on (default: 1)
#
# @example
# make rebuild-node-addons-packages NODE_ADDONS_PACKAGES='@stdlib/blas/base/ddot @stdlib/math/base/assert/is-nan'
#/
rebuild-node-addons-packages: $(NODE_MODULES)
ifeq ($(FAIL_FAST), true)
	$(QUIET) for pkg in $(NODE_ADDONS_PACKAGES); do \
		case "$$pkg" in /*|[a-zA-Z]:*) dir="$$pkg" ;; *) dir="$(SRC_DIR)/$$pkg" ;; esac; \
		echo ''; \
		echo "Rebuilding add-on: $$dir"; \
		( cd "$$dir" && \
			( cd src && MAKEFLAGS= $(MAKE) clean ) && \
			MAKEFLAGS= \
			NODE_PATH="$(NODE_PATH)" \
			GYP_DEFINES="$(NODE_GYP_DEFINES)" \
			$(NODE_GYP) $(NODE_GYP_FLAGS) rebuild ) \
		|| { echo "Error: failed to rebuild add-on: $$dir"; exit 1; }; \
	done
else
	$(QUIET) status=0; \
	for pkg in $(NODE_ADDONS_PACKAGES); do \
		case "$$pkg" in /*|[a-zA-Z]:*) dir="$$pkg" ;; *) dir="$(SRC_DIR)/$$pkg" ;; esac; \
		echo ''; \
		echo "Rebuilding add-on: $$dir"; \
		if ! ( cd "$$dir" && \
			( cd src && MAKEFLAGS= $(MAKE) clean ) && \
			MAKEFLAGS= \
			NODE_PATH="$(NODE_PATH)" \
			GYP_DEFINES="$(NODE_GYP_DEFINES)" \
			$(NODE_GYP) $(NODE_GYP_FLAGS) rebuild ); then \
			echo "Error: failed to rebuild add-on: $$dir"; \
			status=1; \
		fi; \
	done; \
	exit $$status;
endif

.PHONY: rebuild-node-addons-packages
