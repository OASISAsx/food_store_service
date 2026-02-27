import { DiscountStrategy } from "../../model/discount.strategy";
import { Member } from "../../model/member.entity";
import { Order } from "../../model/order.entity";

export class discountMember implements DiscountStrategy {
  apply(total: number, order?: Order, member?: Member): number {
    if (!member?.isMember) return total;

    return total * 0.9;
  }
}
