export default defineShard({
	strategy: async () => {
		const page = await Anthelion.ky('https://www.yuanfudaoschool.com/info/download').text();
		const files = [
			/yuanfudao-student-(\d+\.\d+\.\d+)\.\d+-installer-ia32\.exe/i,
			/yuanfudao-student-(\d+\.\d+\.\d+)\.\d+-installer-x64\.exe/i,
		].map((regex) => {
			const file = regex.exec(page);
			if (!file) throw new Error(`No installer for ${regex}`);
			return file;
		});

		return { version: files[0]![1]!, data: { files: files.map(([file]) => file) } };
	},
	urls: ({ data: { files } }) =>
		files.map((file) => `https://apphub.fbcontent.cn/ape-gallery/app/${file}`),
});
