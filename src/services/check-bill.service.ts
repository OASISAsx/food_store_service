import { DiscountStrategy } from "../model/discount.strategy";
import { Member } from "../model/member.entity";
import { Order } from "../model/order.entity";
import { MenuRepository } from "../repository/menu.repository";

export class CheckBillService {
  constructor(
    private readonly menuRepo: MenuRepository,
    private readonly discount: DiscountStrategy,
  ) {}

  calculate(order: Order, memberCard: Member): number {
    const total = order.reduce((sum, item) => {
      const menu = this.menuRepo.findName(item.name);

      if (!menu) {
        throw new Error(`Menu ${item.name} not found`);
      }

      return sum + item.qty * menu.price;
    }, 0);
    return this.discount.apply(total, order, memberCard);
  }
}
