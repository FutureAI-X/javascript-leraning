// 1. 定义原始JSON字符串
console.log("[原始JSON字符串]")
let json_string = '{"name":"John", "age":30}';
console.log("打印: " + json_string)
console.log("类型: " + typeof json_string)

// 2. 将JSON字符串转换为JSON对象
console.log("\n[JSON字符串 -> JavaScript对象]")
let json_obj = JSON.parse(json_string);
console.log("打印: " + json_obj)
console.log("类型: " + typeof json_obj)

// 3. 将JSON对象转换为JSON字符串
console.log("\n[JavaScript对象 -> JSON字符串]")
let json_string2 = JSON.stringify(json_obj);
console.log("打印: " + json_string2)
console.log("类型: " + typeof json_string2)