// AGTEK publishes a component index pointing at each app's App Installer feed and MSIX package.
export default defineShard({
	strategy: async () => {
		const index = await fetch('https://agtek.s3.amazonaws.com/Agtek/EUkxrlekp0K4').then(
			(response) => response.json(),
		);
		const component = index?.components?.revealclassify;
		if (!component?.appinstaller || !component?.msix)
			throw new Error('revealclassify component not found');
		const feed = await fetch(component.appinstaller).then((response) => response.text());
		const version = /<MainPackage\b[^>]*?\sVersion="(\d+(?:\.\d+)+)"/i.exec(feed)?.[1];
		if (!version) throw new Error('revealclassify MainPackage version not found');

		return { version, data: { component } };
	},
	urls: ({ data: { component } }) => [component.msix as string],
});
