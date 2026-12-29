export default defineShard({
	strategy: 'xml',
	xml: {
		url: 'https://cbs.wondershare.com/go.php?m=upgrade_info&pid=3313&version=1.0.0',
		path: 'Respone.0.WhatNews.0.Item.0.Version.0',
	},
	urls: ['Respone.0.ExeUrl.0'],
});
