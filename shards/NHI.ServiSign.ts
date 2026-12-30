export default defineShard({
	strategy: 'static',
	version: { source: 'product' },
	urls: [
		'https://med.nhi.gov.tw/iwse5000/IWSE5050S03.aspx?AttSeq=7980A8B8F1F3F3C51D991E38E943DC4ABC70147E436CFB13',
	],
	state: { source: 'value', value: '{version}' },
});
