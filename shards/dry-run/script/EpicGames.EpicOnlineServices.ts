import { defineShard } from 'anthelion';
import { komac } from 'anthelion/config';
import { checkVersionInRepo, isStateMatching, updateVersionState } from 'anthelion/helpers';

type Sdks = { results: { sdk: { archive_id: number } } };

// The installer ships inside the C SDK zip and has its own version, so the SDK's archive ID is the state and
// the version is the numeric start of the installer's product version (4.3.1-51434439+++UE5+Release-... is 4.3.1).
const packageIdentifier = 'EpicGames.EpicOnlineServices';
const api = 'https://onlineservices.epicgames.com/api/cosmos/sdk';

export default defineShard(async () => {
	const { results }: Sdks = await fetch(api).then((response) => response.json());
	const state = String(results.sdk.archive_id);
	const installer = {
		url: `${api}/download?archive_id=${state}&archive_type=sdk`,
		nestedInstallerMatches: ['SDK/Tools/EpicOnlineServicesInstaller.exe'],
	};
	// Dry runs must reach the analysis below, because the raw version is not the package version.
	const dryRun = process.argv.includes('--dry-run');
	if (!dryRun && (await isStateMatching({ packageIdentifier, state }))) {
		return { version: { source: 'product' }, urls: () => [installer], state };
	}

	const { versions } = await komac.analyzeInstaller(installer);
	const version = /^\d+(?:\.\d+)+/.exec(versions.product ?? '')?.[0];
	if (!version) throw new Error(`No version in EpicOnlineServicesInstaller.exe: ${versions.product}`);

	// Most SDK releases keep the same installer; save the ID so the SDK is not downloaded again.
	if (!dryRun && (await checkVersionInRepo({ version, packageIdentifier }))) {
		await updateVersionState({ packageIdentifier, state });
	}

	return { version, urls: () => [installer], state };
});
