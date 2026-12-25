// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

import type { APIRoute } from "astro";
import { parts } from "../../components/docs/index.ts";

/** What the search of the Docs reads, when it is opened. */
export const GET: APIRoute = async () => Response.json(await parts());
