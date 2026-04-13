declare function sumArray(n: number[]): Number;
interface User {
    name: string;
    age: number;
    bul: boolean;
}
declare function createUser(): User;
declare enum OrderStatus {
    Pending = "Pending",
    Shipped = "Shipped",
    Delivered = "Delivered",
    Cancelled = "Cancelled"
}
declare function getOrderStatus(status: OrderStatus): string;
export { sumArray, createUser, OrderStatus, getOrderStatus };
//# sourceMappingURL=main.d.ts.map