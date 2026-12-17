import { describe, expect, it } from "bun:test";

import { Route } from "./@{$workspaceSlug}";

type Redirect = { href?: string; statusCode?: number };

/** Where the layout's `beforeLoad` sent `href`, or undefined when it let it load */
const redirectFor = async (href: string): Promise<Redirect | undefined> => {
  const beforeLoad = Route.options.beforeLoad as unknown as (ctx: {
    location: { href: string };
    params: { workspaceSlug: string };
  }) => Promise<unknown>;

  try {
    await beforeLoad({
      location: { href },
      params: { workspaceSlug: (href.split(/[/?#]/)[1] ?? "").slice(1) },
    });
    return undefined;
  } catch (error) {
    return (error as { options: Redirect }).options;
  }
};

describe("workspace handle addresses", () => {
  it("move capitals in the handle to the lowercase form for good", async () => {
    expect(await redirectFor("/@Acme?tab=Open#Top")).toEqual(
      expect.objectContaining({ href: "/@acme?tab=Open#Top", statusCode: 301 }),
    );
    expect(await redirectFor("/@ACME/~/Settings")).toEqual(
      expect.objectContaining({ href: "/@acme/~/Settings", statusCode: 301 }),
    );
  });

  it("leave a lowercase address alone", async () => {
    expect(await redirectFor("/@acme/~/settings")).toBeUndefined();
  });
});
