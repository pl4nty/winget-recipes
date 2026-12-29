// The product page links the release notes of the current major; the installer folder is named after the major.
export default defineShard({
	strategy: async () => {
		const product = await fetch('https://biognosys.com/software/spectronaut/').then((response) =>
			response.text(),
		);
		const {
			captures: { notes },
		} = Anthelion.match(
			product,
			/href="(?<notes>https:\/\/biognosys\.com\/resources\/spectronaut\d+-release-notes\/)"/i,
			'No Spectronaut release notes link found',
		);
		const page = await fetch(notes).then((response) => response.text());
		const {
			captures: { version, major },
		} = Anthelion.match(
			page,
			/\[(?:Hot-?Fix|Update)\s+(?<version>(?<major>\d+)\.\d+\.\d+\.\d+)\]/i,
			'No Spectronaut version found',
		);

		return { version, data: { major, notes } };
	},
	urls: ({ version, data: { major } }) => [
		`https://files.biognosys.com/058_Spectronaut/Installer/SN${major}/Spectronaut_${version}_setup.exe`,
	],
	releaseNotes: ({ data: { notes } }) => ({ releaseNotesUrl: notes }),
});
