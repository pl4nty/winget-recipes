export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'suxiaoshao',
		repo: 'gupi',
	},
	urls: [
		'https://github.com/suxiaoshao/gupi/releases/download/v{version}/Gupi_{version}_x64_en-US.msi',
		'https://github.com/suxiaoshao/gupi/releases/download/v{version}/Gupi_{version}_x64_zh-CN.msi',
		'https://github.com/suxiaoshao/gupi/releases/download/v{version}/Gupi_{version}_x64_zh-TW.msi',
		'https://github.com/suxiaoshao/gupi/releases/download/v{version}/Gupi_{version}_x64_ja-JP.msi',
		'https://github.com/suxiaoshao/gupi/releases/download/v{version}/Gupi_{version}_x64_ko-KR.msi',
		'https://github.com/suxiaoshao/gupi/releases/download/v{version}/Gupi_{version}_x64_de-DE.msi',
		'https://github.com/suxiaoshao/gupi/releases/download/v{version}/Gupi_{version}_x64_fr-FR.msi',
		'https://github.com/suxiaoshao/gupi/releases/download/v{version}/Gupi_{version}_x64_es-ES.msi',
		'https://github.com/suxiaoshao/gupi/releases/download/v{version}/Gupi_{version}_x64_pt-BR.msi',
	],
});
