import { defineTool } from "eve/tools";
import { z } from "zod";

import { fetchPolicyAnswers, POLICY_TYPES } from "../../lib/shopify/operations/policies/server";
import { agentProfileUrl } from "../lib/profile";

export default defineTool({
  description:
    "Answer questions about this store's shipping, returns, payments, warranty, sizing, care, contact details, policies, and FAQs.",
  inputSchema: z.strictObject({
    policyTypes: z
      .array(z.enum(POLICY_TYPES))
      .max(POLICY_TYPES.length)
      .optional()
      .describe(
        "Relevant policy topics, such as refund for returns or contact for hours. These are hints, not filters.",
      ),
    query: z.string().trim().min(1).max(500).describe("The shopper's question."),
  }),
  execute: async ({ policyTypes, query }) => {
    try {
      return {
        results: await fetchPolicyAnswers({ policyTypes, profile: agentProfileUrl("ask"), query }),
      };
    } catch {
      return { error: "Store policies are unavailable." };
    }
  },
});
