/// <reference path="../pb_data/types.d.ts" />
migrate((app) => {
  const collection = app.findCollectionByNameOrId("payment_methods");

  const record0 = new Record(collection);
    record0.set("code", "stripe");
    record0.set("name", "Stripe");
    record0.set("enabled", true);
    record0.set("type", "hosted");
    record0.set("config_json", "{\"currencySupport\":[\"USD\",\"EUR\",\"GBP\"],\"fees\":0.029}");
  try {
    app.save(record0);
  } catch (e) {
    if (e.message.includes("Value must be unique")) {
      console.log("Record with unique value already exists, skipping");
    } else {
      throw e;
    }
  }

  const record1 = new Record(collection);
    record1.set("code", "paypal");
    record1.set("name", "PayPal");
    record1.set("enabled", true);
    record1.set("type", "hosted");
    record1.set("config_json", "{\"currencySupport\":[\"USD\",\"EUR\",\"GBP\"],\"fees\":0.034}");
  try {
    app.save(record1);
  } catch (e) {
    if (e.message.includes("Value must be unique")) {
      console.log("Record with unique value already exists, skipping");
    } else {
      throw e;
    }
  }

  const record2 = new Record(collection);
    record2.set("code", "bank_wire");
    record2.set("name", "Bank Wire Transfer");
    record2.set("enabled", true);
    record2.set("type", "manual");
    record2.set("config_json", "{\"currencySupport\":[\"USD\",\"EUR\",\"GBP\"],\"processingTime\":\"3-5 business days\"}");
  try {
    app.save(record2);
  } catch (e) {
    if (e.message.includes("Value must be unique")) {
      console.log("Record with unique value already exists, skipping");
    } else {
      throw e;
    }
  }

  const record3 = new Record(collection);
    record3.set("code", "crypto");
    record3.set("name", "Cryptocurrency");
    record3.set("enabled", true);
    record3.set("type", "manual");
    record3.set("config_json", "{\"currencySupport\":[\"USDT\",\"BTC\",\"ETH\"],\"networks\":[\"ethereum\",\"bitcoin\"]}");
  try {
    app.save(record3);
  } catch (e) {
    if (e.message.includes("Value must be unique")) {
      console.log("Record with unique value already exists, skipping");
    } else {
      throw e;
    }
  }
}, (app) => {
  // Rollback: record IDs not known, manual cleanup needed
})