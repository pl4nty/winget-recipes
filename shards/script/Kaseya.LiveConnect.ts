import { defineShard } from 'anthelion';
import { match } from 'anthelion/helpers';

// The wrapper always reports 1.0.0.0. The package uses the file version of KaseyaLiveConnect.exe, which the File table
// of the MSI inside has. The MSI ends just before the wrapper's last section, so the end of the file is enough.
// The MSI string pool has no separators, so the language (1033) after the version marks its end.
const url = 'https://saas15.kaseya.net/ManagedFiles/VSAHiddenFiles/KaseyaLiveConnect/win64/LiveConnect.exe';

export default defineShard(async () => {
	const response = await fetch(url, { headers: { range: 'bytes=-524288' } });
	if (response.status !== 206) throw new Error(`${url} returned ${response.status} for a range request`);
	const end = Buffer.from(await response.arrayBuffer()).toString('latin1');
	const {
		groups: [version],
	} = match(end, /\|KaseyaLiveConnect\.exe(\d+\.\d+\.\d+\.\d+?)1033/, 'No KaseyaLiveConnect.exe version found');

	return {
		version,
		urls: () => [url],
		replace: true,
		releaseNotes: { releaseNotesUrl: 'https://helpdesk.kaseya.com/hc/en-gb' },
	};
});
