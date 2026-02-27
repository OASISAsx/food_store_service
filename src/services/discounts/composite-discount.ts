import { DiscountStrategy } from "../../model/discount.strategy";
import { Member } from "../../model/member.entity";
import { Order } from "../../model/order.entity";

export class CompositeDiscount implements DiscountStrategy {
  constructor(private readonly strategies: DiscountStrategy[]) {}
  apply(total: number, Order?: Order, isMember?: Member): number {
    return this.strategies.reduce((currentTotal, strategy) => {
      return strategy.apply(currentTotal, Order, isMember);
    }, total);
  }
}
