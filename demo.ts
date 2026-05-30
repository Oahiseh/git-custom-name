// 简单代码段：打印问候并计算两个数的和

function greet(name: string): string {
	return `Hello, ${name}!`;
}

function sum(a: number, b: number): number {
	return a + b;
}

// 示例用法
const name = '世界';
console.log(greet(name));
console.log('2 + 3 =', sum(2, 3));

export { greet, sum };
