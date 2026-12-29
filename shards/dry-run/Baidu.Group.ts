function baiduSI(page: string) {
	return defineShard({
		strategy: 'electron-builder',
		electronBuilder: {
			url: `https://fanyiapp.cdn.bcebos.com/tongchuan/${page}update/latest.yml`,
		},
	});
}

export default {
	'Baidu.BaiduSIAssistant': baiduSI('assistant/'),
	'Baidu.BaiduSIMeeting': baiduSI(''),
};
