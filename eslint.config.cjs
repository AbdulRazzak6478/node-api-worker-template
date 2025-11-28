// eslint.config.cjs — ESLint v9+ Flat Config (CommonJS)

const js = require("@eslint/js");
const globals = require("globals");

// Plugins
const importPlugin = require("eslint-plugin-import");
const unicorn = require("eslint-plugin-unicorn");

module.exports = [
  // Base recommended ESLint rules:
  js.configs.recommended,

  // Base rules from eslint-plugin-import
  {
    rules: {
      ...importPlugin.configs.recommended.rules
    }
  },

  // Your custom config rules
  {
    files: ["**/*.js"],

    languageOptions: {
      ecmaVersion: "latest",
      sourceType: "script",
      globals: {
        ...globals.node
      }
    },

    plugins: {
      import: importPlugin,
      unicorn: unicorn,
    },

    settings: {
      "import/resolver": {
        node: {
          extensions: [".js", ".json"]
        }
      }
    },

    rules: {
      // ------------------------------------
      // Core Code Quality Rules
      // ------------------------------------
      "no-undef": "error",
      "no-unused-vars": [
        "warn",
        {
          vars: "all",
          args: "after-used",
          ignoreRestSiblings: true
        }
      ],
      eqeqeq: ["error", "always"],
      "no-var": "error",
      "prefer-const": "warn",
      curly: ["error", "all"],
      "no-empty": "warn",
      "no-console": ["warn", { allow: ["warn", "error", "log"] }],
      "no-return-await": "warn",
      "no-multiple-empty-lines": ["warn", { max: 2 }],

      // ------------------------------------
      // Import Plugin Rules
      // ------------------------------------
      "import/no-unresolved": ["error", { commonjs: true }],

      "import/no-internal-modules": [
        "warn",
        {
          allow: [
            "**/config/*.js",
            "**/routes/*.routes.js",
            "**/controllers/*.controller.js",
            "**/middlewares/*.middleware.js",
            "**/services/*.service.js",
            "**/repositories/*.repository.js",
            "**/models/*.model.js",
            "**/queues/*.queue.js",
            "**/queues/*.js",
            "**/workers/*.worker.js",
            "**/processors/*.processor.js",
            "**/processors/index.js",
            "**/rabbitmq/*.js",
            "**/schedulers/*.scheduler.js",
            "**/utils/*.util.js",
            "**/helpers/*.helper.js",
            "**/core/*.js",
            "**/loaders/*.js"
          ]
        }
      ],

      "no-restricted-syntax": [
        "error",
        {
          selector: "CallExpression[callee.name='require'] Literal[value=/.*[A-Z0-9_ \t!@#$%^&*()+=~`{}[\\]|:;\"'<>,?\\\\].*/]",
          message: "Invalid require path: only lowercase kebab-case characters (a-z, -, ., /) are allowed."
        }
      ]


      // "no-restricted-imports": [
      //   "error",
      //   {
      //     patterns: [
      //       {
      //         group: ["*.*[A-Z]*", "*[A-Z]*"],
      //         caseSensitive: true,
      //         message:
      //           "Import paths must be lowercase and kebab-case only (no uppercase letters allowed)."
      //       }
      //     ]
      //   }
      // ],

      // Enforce lowercase kebab-case import paths : it will work on ES modules
      // "no-restricted-imports": [
      //   "error",
      //   {
      //     patterns: [
      //       {
      //         group: ["*[^a-z0-9\\-./]*"],
      //         caseSensitive: true,
      //         message:
      //           "Import paths must be lowercase kebab-case only (no uppercase)."
      //       }
      //     ]
      //   }
      // ],

      // "no-restricted-modules": [
      //   "error",
      //   {
      //     "patterns": [
      //       {
      //         "group": ["*[^a-z0-9\\-./]*"],
      //         "message": "Require paths must be lowercase kebab-case only."
      //       }
      //     ]
      //   }
      // ]

      // Enforce lowercase filenames in filesystem
      // "filenames/match-regex": ["error", "^[a-z0-9.-]+$", true],

      // ------------------------------------
      // Filename Case Enforcement
      // ------------------------------------
      // "unicorn/filename-case": [
      //   "error",
      //   {
      //     case: "kebabCase"
      //   }
      // ]

      // "no-restricted-imports": [
      //   "error",
      //   {
      //     patterns: [
      //       {
      //         group: ["*[^a-z0-9\\-./]*"],
      //         caseSensitive: true,
      //         message: "ES import paths must be lowercase kebab-case."
      //       }
      //     ]
      //   }
      // ],

      // "no-restricted-modules": [
      //   "error",
      //   {
      //     patterns: [
      //       {
      //         group: ["*[^a-z0-9\\-./]*"],
      //         message: "Require() paths must be lowercase kebab-case."
      //       }
      //     ]
      //   }
      // ]
    }
  }
];
