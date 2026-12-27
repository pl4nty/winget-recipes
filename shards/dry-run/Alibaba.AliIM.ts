// The AliWangWang home page is a React app; its versioned bundle holds the Windows download link.
export default defineShard({
	strategy: async () => {
		const page = await fetch('https://market.m.taobao.com/app/im/ww-home/index.html').then(
			(response) => response.text(),
		);
		const bundle =
			/src="((?:https:)?\/\/g\.alicdn\.com\/im\/ww-home\/[^"]+\/detail\.min\.js)[^"]*"/i.exec(
				page,
			)?.[1];
		if (!bundle) throw new Error('AliWangWang page bundle not found');
		const script = await fetch(bundle.startsWith('//') ? `https:${bundle}` : bundle).then(
			(response) => response.text(),
		);
		const match =
			/"(https:\/\/download\.alicdn\.com\/wangwang\/AliIM_taobao_\((\d+\.\d+\.\d+[a-z]*)\)\.exe)"/i.exec(
				script,
			);
		if (!match) throw new Error('AliIM Windows installer link not found');

		return { version: match[2]!, data: { match } };
	},
	urls: ({ data: { match } }) => [match[1]!],
});
