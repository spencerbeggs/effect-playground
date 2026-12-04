import { AgentPlugin } from "@vitest-agent/plugin";
import type { TestProjectInlineConfiguration } from "vitest/config";
import { configDefaults, defineConfig } from "vitest/config";

/** One Vitest project per workspace package that has tests under `__test__/`. */
const packageProject = (name: string, dir: string): TestProjectInlineConfiguration => ({
	extends: true,
	test: {
		name,
		environment: "node",
		include: [`${dir}/__test__/**/*.{test,spec}.{ts,tsx,js,jsx}`],
		exclude: [...configDefaults.exclude, `${dir}/__test__/{fixtures,snapshots,utils}/**`],
	},
});

export default defineConfig({
	plugins: [
		AgentPlugin({
			console: {
				human: "stream",
				agent: "agent",
			},
			coverageTargets: { lines: 90, functions: 90, statements: 90, branches: 85 },
		}),
	],
	test: {
		projects: [packageProject("@effected/library", "library"), packageProject("@effected/package", "package")],
		tags: [...AgentPlugin.TAGS],
		pool: "forks",
		globalSetup: ["vitest.setup.ts"],
		coverage: {
			provider: "v8",
			thresholds: { lines: 70, functions: 70, statements: 70, branches: 65 },
			exclude: [],
		},
	},
});
