import { defineConfig, globalIgnores } from "eslint/config"
import angular from "angular-eslint"
import tseslint from "typescript-eslint"
import eslintPluginPrettierRecommended from "eslint-plugin-prettier/recommended"

export default defineConfig([
	globalIgnores(["projects/**/*"]),
	{
		files: ["**/*.ts"],

		extends: [...tseslint.configs.recommended, ...angular.configs.tsRecommended, eslintPluginPrettierRecommended],
		processor: angular.processInlineTemplates,

		rules: {
			"@angular-eslint/directive-selector": [
				"error",
				{
					type: "attribute",
					prefix: "app",
					style: "camelCase",
				},
			],

			"@angular-eslint/component-selector": [
				"error",
				{
					type: "element",
					prefix: "app",
					style: "kebab-case",
				},
			],
		},
	},
	{
		files: ["**/*.html"],

		extends: [
			// Apply the recommended Angular template rules
			...angular.configs.templateRecommended,
			// Apply the Angular template rules which focus on accessibility of our apps
			...angular.configs.templateAccessibility,
		],
		rules: {
			"@angular-eslint/template/prefer-self-closing-tags": ["error"],
			"@angular-eslint/template/label-has-associated-control": [
				"error",
				{
					controlComponents: ["input", "meter", "output", "progress", "select", "textarea", "app-toggle"],
				},
			],
		},
	},
])
