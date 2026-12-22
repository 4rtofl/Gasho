// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

import sitemap from "@astrojs/sitemap";
import { defineConfig } from "astro/config";

export default defineConfig({
	site: "https://gasho.app",
	trailingSlash: "always",
	integrations: [sitemap()],
	// The pictures of the authors. The build copies them, so that visitors' browsers do not ask GitHub.
	image: { domains: ["avatars.githubusercontent.com"] },
});
