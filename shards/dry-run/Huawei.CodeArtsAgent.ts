export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://ide.ap-southeast-1.myhuaweicloud.com/v1/release-info/latest?sub_product_name=ai&os_type=windows&is_server=false&arch=X86-64',
		path: 'result.version',
	},
	urls: ['result.url'],
});
