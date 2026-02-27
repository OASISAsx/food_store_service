import { discountMember } from "../services/discounts/discount-member";

describe("DiscountMember", () => {
  let discount: discountMember;

  beforeEach(() => {
    discount = new discountMember();
  });

  it("should apply 10% discount for member", () => {
    const discount = new discountMember();

    const result = discount.apply(100, undefined, { isMember: true });

    expect(result).toBe(90);
  });

  it("should apply 10% discount for member", () => {
    const discount = new discountMember();
    const order = [{ name: "Pink set", qty: 2 }];
    const result = discount.apply(160, order, { isMember: true });

    expect(result).toBe(144);
  });

  it("should return 0 if total is 0", () => {
    const result = discount.apply(100, undefined, { isMember: false });

    expect(result).toBe(100);
  });
});
