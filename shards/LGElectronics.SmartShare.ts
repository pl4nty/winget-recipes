export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: [
		'https://ngfts.lge.com/fts/gftsDownload.lge?biz_code=LGDLNA&func_code=LGDLNA&file_path=/lgdlna/lgdlna/LG_SmartShare_WAL_33_2.3.1511.1201.zip',
	],
	state: {
		source: 'response-header',
		url: 'https://ngfts.lge.com/fts/gftsDownload.lge?biz_code=LGDLNA&func_code=LGDLNA&file_path=/lgdlna/lgdlna/LG_SmartShare_WAL_33_2.3.1511.1201.zip',
		header: 'last-modified',
	},
	replace: true,
});
