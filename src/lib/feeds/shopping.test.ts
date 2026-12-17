import assert from "node:assert/strict";
import { describe, it } from "node:test";
import type { FeedProduct } from "./types";
import {
  buildGoogleShoppingXml,
  isShoppingEligible,
  shoppingDescription,
  shoppingMerchantFromId,
  shoppingProductPath,
  shoppingRawProductId,
  toShoppingFeedItem,
} from "./shopping";

function product(
  partial: Partial<FeedProduct> &
    Pick<FeedProduct, "title" | "merchant" | "categorySlug">,
): FeedProduct {
  return {
    id: `${partial.merchant}:123`,
    desc: "",
    category: "",
    brand: "TestBrand",
    price: 2999,
    oldPrice: null,
    image: "https://cdn.shopify.com/s/files/test.jpg",
    url: "https://www.partner-ads.com/dk/klikbanner.php?x=1",
    inStock: true,
    ...partial,
  };
}

describe("isShoppingEligible", () => {
  it("accepts Ascendic løbebånd in stock with price and image", () => {
    assert.equal(
      isShoppingEligible(
        product({
          title: "Ascendic Essential Walking Pad",
          merchant: "Ascendic.dk",
          categorySlug: "loebebaand",
        }),
      ),
      true,
    );
  });

  it("accepts WorkWalk motionscykel and GoPad romaskine", () => {
    assert.equal(
      isShoppingEligible(
        product({
          title: "WorkWalk Bike",
          merchant: "WorkWalk",
          categorySlug: "motionscykel",
          id: "WorkWalk:1",
        }),
      ),
      true,
    );
    assert.equal(
      isShoppingEligible(
        product({
          title: "GoPad Rower",
          merchant: "GoPad",
          categorySlug: "romaskine",
          id: "GoPad:2",
        }),
      ),
      true,
    );
  });

  it("rejects other merchants", () => {
    assert.equal(
      isShoppingEligible(
        product({
          title: "Odin C200",
          merchant: "Apuls.dk",
          categorySlug: "motionscykel",
          id: "Apuls.dk:1",
        }),
      ),
      false,
    );
  });

  it("rejects crosstrainer, styrkemaskiner and tilbehoer", () => {
    assert.equal(
      isShoppingEligible(
        product({
          title: "Crosstrainer X",
          merchant: "Ascendic.dk",
          categorySlug: "crosstrainer",
        }),
      ),
      false,
    );
    assert.equal(
      isShoppingEligible(
        product({
          title: "Power rack",
          merchant: "FITNESSFREE.DK",
          categorySlug: "styrkemaskiner",
          id: "FITNESSFREE.DK:11",
        }),
      ),
      false,
    );
    assert.equal(
      isShoppingEligible(
        product({
          title: "Måtte",
          merchant: "AVA Beauty",
          categorySlug: "tilbehoer",
          id: "AVA Beauty:9",
        }),
      ),
      false,
    );
  });

  it("rejects missing price, image or out of stock", () => {
    assert.equal(
      isShoppingEligible(
        product({
          title: "Pad",
          merchant: "Ascendic.dk",
          categorySlug: "loebebaand",
          price: null,
        }),
      ),
      false,
    );
    assert.equal(
      isShoppingEligible(
        product({
          title: "Pad",
          merchant: "Ascendic.dk",
          categorySlug: "loebebaand",
          image: "",
        }),
      ),
      false,
    );
    assert.equal(
      isShoppingEligible(
        product({
          title: "Pad",
          merchant: "Ascendic.dk",
          categorySlug: "loebebaand",
          inStock: false,
        }),
      ),
      false,
    );
  });
});

describe("shopping paths", () => {
  it("maps merchant config id and encodes product id", () => {
    const p = product({
      title: "Essential",
      merchant: "Ascendic.dk",
      categorySlug: "loebebaand",
      id: "Ascendic.dk:56388648173912",
    });
    assert.equal(shoppingRawProductId(p), "56388648173912");
    assert.equal(
      shoppingProductPath(p),
      "/produkt/ascendic/56388648173912",
    );
    assert.equal(shoppingMerchantFromId("ascendic"), "Ascendic.dk");
    assert.equal(shoppingMerchantFromId("ava-beauty"), "AVA Beauty");
  });

  it("returns null path for non-shopping merchant", () => {
    const p = product({
      title: "X",
      merchant: "Apuls.dk",
      categorySlug: "loebebaand",
      id: "Apuls.dk:1",
    });
    assert.equal(shoppingProductPath(p), null);
  });
});

describe("shoppingDescription", () => {
  it("uses feed desc when present", () => {
    const p = product({
      title: "Pad",
      merchant: "Ascendic.dk",
      categorySlug: "loebebaand",
      desc: "Kompakt gåbånd til kontoret.",
    });
    assert.equal(shoppingDescription(p), "Kompakt gåbånd til kontoret.");
  });

  it("falls back to category template when desc empty", () => {
    const p = product({
      title: "Ascendic 7021",
      merchant: "Ascendic.dk",
      categorySlug: "loebebaand",
      desc: "  ",
    });
    const desc = shoppingDescription(p);
    assert.match(desc, /Ascendic 7021/);
    assert.match(desc, /Løbebånd/);
    assert.match(desc, /Ascendic\.dk/);
  });
});

describe("Google Shopping XML mapping", () => {
  it("maps eligible product to Fitlist link and g: fields", () => {
    const p = product({
      title: "Ascendic Essential Walking Pad",
      merchant: "Ascendic.dk",
      categorySlug: "loebebaand",
      id: "Ascendic.dk:56388648173912",
      price: 1499,
      brand: "Ascendic",
    });
    const item = toShoppingFeedItem(p);
    assert.ok(item);
    assert.equal(item!.id, "Ascendic.dk:56388648173912");
    assert.equal(
      item!.link,
      "https://www.fitlist.dk/produkt/ascendic/56388648173912",
    );
    assert.equal(item!.price, "1499.00 DKK");
    assert.equal(item!.availability, "in_stock");
    assert.equal(item!.brand, "Ascendic");
    assert.equal(item!.productType, "Løbebånd");
    assert.equal(item!.condition, "new");
    assert.equal(item!.identifierExists, false);
  });

  it("returns null for ineligible products", () => {
    const p = product({
      title: "Måtte",
      merchant: "AVA Beauty",
      categorySlug: "tilbehoer",
      id: "AVA Beauty:1",
    });
    assert.equal(toShoppingFeedItem(p), null);
  });

  it("builds XML with g: namespace and Fitlist product links", () => {
    const p = product({
      title: "WorkWalk Classic",
      merchant: "WorkWalk",
      categorySlug: "loebebaand",
      id: "WorkWalk:52614816366935",
      price: 1999,
    });
    const xml = buildGoogleShoppingXml([p]);
    assert.match(xml, /xmlns:g="http:\/\/base\.google\.com\/ns\/1\.0"/);
    assert.match(xml, /<g:id>WorkWalk:52614816366935<\/g:id>/);
    assert.match(
      xml,
      /<link>https:\/\/www\.fitlist\.dk\/produkt\/workwalk\/52614816366935<\/link>/,
    );
    assert.match(xml, /<g:price>1999\.00 DKK<\/g:price>/);
    assert.match(xml, /<g:identifier_exists>false<\/g:identifier_exists>/);
    assert.doesNotMatch(xml, /partner-ads\.com/);
  });

  it("escapes XML special characters in title", () => {
    const p = product({
      title: `Pad & "Pro" <mini>`,
      merchant: "GoPad",
      categorySlug: "loebebaand",
      id: "GoPad:42",
    });
    const xml = buildGoogleShoppingXml([p]);
    assert.match(xml, /<!\[CDATA\[Pad & "Pro" <mini>\]\]>/);
  });
});
