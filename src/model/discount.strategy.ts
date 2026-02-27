import { Member } from "./member.entity";
import { Order } from "./order.entity";

export interface DiscountStrategy {
  apply(total: number, order?: Order, isMember?: Member): number;
}
