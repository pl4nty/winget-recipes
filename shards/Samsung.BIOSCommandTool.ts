export default defineShard({
	strategy: 'static',
	version: { source: 'product' },
	urls: [
		'https://org.downloadcenter.samsung.com/downloadfile/ContentsFile.aspx?CttFileID=9888595&CDCttType=SW&ModelType=C&ModelName=&VPath=SW/202409/20240925081145190/BASW-A3789A0A_1063.zip',
	],
	state: { source: 'value', value: '{version}' },
});
