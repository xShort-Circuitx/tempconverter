
const { celsiusToFahrenheit, fahrenheitToCelsius } = require('./converter');

let testsPassed = 0;
let testsFailed = 0;

function testConversion(description, actual, expected) {
  if (actual === expected) {
    console.log(`✓ Test Passed: ${description}`);
    console.log(`  Expected: ${expected}, Got: ${actual}\n`);
    testsPassed++;
  } else {
    console.error(`✗ Test Failed: ${description}`);
    console.error(`  Expected: ${expected}, Got: ${actual}\n`);
    testsFailed++;
  }
}

testConversion(
  'Convert 0°C to Fahrenheit',
  celsiusToFahrenheit(0),
  32
);

testConversion(
  'Convert 100°C to Fahrenheit',
  celsiusToFahrenheit(100),
  212
);

testConversion(
  'Convert 212°F to Celsius',
  fahrenheitToCelsius(212),
  100
);

testConversion(
  'Convert 32°F to Celsius',
  fahrenheitToCelsius(32),
  0
);

testConversion(
  'Convert -40°C to Fahrenheit (same in both scales)',
  celsiusToFahrenheit(-40),
  -40
);

console.log('=====================================');
console.log(`Tests Passed: ${testsPassed}`);
console.log(`Tests Failed: ${testsFailed}`);
console.log('=====================================\n');

if (testsFailed > 0) {
  console.error('Some tests failed!');
  process.exit(1);
} else {
  console.log('All tests passed! ✓');
  process.exit(0);
}