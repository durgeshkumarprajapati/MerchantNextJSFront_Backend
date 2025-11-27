import {
  MerchantCreateSchema,
  TransactionCreateSchema
} from "../lib/validation";

describe("MerchantCreateSchema", () => {
  it("accepts valid input", () => {
    const result = MerchantCreateSchema.safeParse({
      name: "Test Merchant",
      email: "test@example.com"
    });
    expect(result.success).toBe(true);
  });

  it("rejects invalid email", () => {
    const result = MerchantCreateSchema.safeParse({
      name: "Test",
      email: "not-an-email"
    });
    expect(result.success).toBe(false);
  });
});

describe("TransactionCreateSchema", () => {
  it("accepts valid input", () => {
    const result = TransactionCreateSchema.safeParse({
      merchantId: "550e8400-e29b-41d4-a716-446655440000",
      amount: 100,
      status: "SUCCESS",
      currency: "INR"
    });
    expect(result.success).toBe(true);
  });

  it("rejects non-positive amount", () => {
    const result = TransactionCreateSchema.safeParse({
      merchantId: "550e8400-e29b-41d4-a716-446655440000",
      amount: 0,
      status: "SUCCESS",
      currency: "INR"
    });
    expect(result.success).toBe(false);
  });
});
