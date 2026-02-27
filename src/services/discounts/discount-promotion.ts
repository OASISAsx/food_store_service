import { DiscountStrategy } from "../../model/discount.strategy";
import { Order } from "../../model/order.entity";
import { MenuRepository } from "../../repository/menu.repository";

export class discountPromotion implements DiscountStrategy {
  private foodPromotion = ["Orange set", "Pink set", "Green set"];

  constructor(private readonly menuRepo: MenuRepository) {}

  apply(total: number, order: Order): number {
    const discount = order.reduce((sum, item) => {
      if (!this.foodPromotion.includes(item.name) || item.qty < 2) {
        return sum;
      }

      const menu = this.menuRepo.findName(item.name);
      if (!menu) return sum;

      const itemTotal = menu.price * item.qty;

      return sum + itemTotal * 0.05;
    }, 0);

    return total - discount;
  }
}
