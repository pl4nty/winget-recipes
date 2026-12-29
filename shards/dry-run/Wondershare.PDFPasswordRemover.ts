export default defineShard({
	strategy: 'xml',
	xml: {
		url: 'https://cbs.wondershare.com/go.php?m=upgrade_info&pid=526&version=1.1.0',
		path: 'Respone.0.WhatNews.0.Item.0.Version.0',
	},
	urls: ['https://download.wondershare.com/cbs_down/pdf-password-remover_full526.exe'],
});
