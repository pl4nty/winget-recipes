/** Reads the version (group 1) from the file name that a server gives to a download without a version in its URL. */
export const filenameVersion = async (url: string, regex: RegExp) => {
	const { headers } = await Anthelion.ky.head(url);
	const {
		groups: [version],
	} = Anthelion.match(headers.get('content-disposition'), regex, 'No version in the file name');

	return { version };
};
