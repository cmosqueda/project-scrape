import baseClient from "./base";

export const TestService = {
  testConnection: () => baseClient.get("/test/"),
};
