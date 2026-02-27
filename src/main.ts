import { MenuFetch } from "./repository/menu.fetch";
import { CheckBillService } from "./services/check-bill.service";
import { CompositeDiscount } from "./services/discounts/composite-discount";
import { discountMember } from "./services/discounts/discount-member";
import { discountPromotion } from "./services/discounts/discount-promotion";

const menuRepo = new MenuFetch();
const discount = new discountPromotion(menuRepo);
const member = new discountMember();
const copositeDiscount = new CompositeDiscount([discount, member]);
const checkBill = new CheckBillService(menuRepo, copositeDiscount);
const order = [
  { name: "Orange set", qty: 2 },
  { name: "Pink set", qty: 2 },
  { name: "Yellow set", qty: 1 },
];
const memberCard = { isMember: false };

const total = checkBill.calculate(order, memberCard);

console.log("Total:", total);
