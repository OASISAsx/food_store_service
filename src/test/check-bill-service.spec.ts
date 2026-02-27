import { CheckBillService } from "../services/check-bill.service";
import { CompositeDiscount } from "../services/discounts/composite-discount";

describe("CheckBillService", () => {
  let service: CheckBillService;

  const mockMenuRepo = {
    findName: jest.fn(),
  };

  const mockDiscount = {
    apply: jest.fn(),
  };

  beforeEach(() => {
    service = new CheckBillService(
      mockMenuRepo as any,
      mockDiscount as unknown as CompositeDiscount,
    );
  });

  it("should calculate total price without discount", () => {
    const order = [{ name: "Pink set", qty: 2 }];

    mockMenuRepo.findName.mockReturnValue({ name: "Pink set", price: 80 });
    mockDiscount.apply.mockImplementation((total) => total);

    const result = service.calculate(order, { isMember: false });

    expect(mockMenuRepo.findName).toHaveBeenCalledWith("Pink set");
    expect(mockDiscount.apply).toHaveBeenCalledWith(160, order, {
      isMember: false,
    });
    expect(result).toBe(160);
  });

  it("should apply discount", () => {
    const order = [{ name: "Pink set", qty: 2 }];

    mockMenuRepo.findName.mockReturnValue({ name: "Pink set", price: 80 });
    mockDiscount.apply.mockReturnValue(140);

    const result = service.calculate(order, { isMember: true });

    expect(result).toBe(140);
  });
});
