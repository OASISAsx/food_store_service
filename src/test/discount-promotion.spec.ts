import { MenuRepository } from "../repository/menu.repository";
import { discountPromotion } from "../services/discounts/discount-promotion";

describe("DiscountPromotion", () => {
  let discount: discountPromotion;

  const mockMenuRepo: MenuRepository = {
    findName: jest.fn(),
  };

  beforeEach(() => {
    jest.clearAllMocks();
    discount = new discountPromotion(mockMenuRepo);
  });

  it("should apply 5% discount when qty >= 2", () => {
    const order = [{ name: "Pink set", qty: 2 }];

    (mockMenuRepo.findName as jest.Mock).mockReturnValue({
      name: "Pink set",
      price: 80,
    });

    const result = discount.apply(160, order);

    expect(mockMenuRepo.findName).toHaveBeenCalledWith("Pink set");
    expect(result).toBe(152);
  });

  it("should not apply discount if qty < 2", () => {
    const order = [{ name: "Pink set", qty: 1 }];

    (mockMenuRepo.findName as jest.Mock).mockReturnValue({
      name: "Pink set",
      price: 80,
    });

    const result = discount.apply(80, order);

    expect(result).toBe(80);
  });

  it("should not apply discount for non-promotion food", () => {
    const order = [{ name: "Blue set", qty: 2 }];

    (mockMenuRepo.findName as jest.Mock).mockReturnValue({
      name: "Blue set",
      price: 30,
    });

    const result = discount.apply(60, order);

    expect(result).toBe(60);
  });
});
