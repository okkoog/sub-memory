# Doctor · Shop Clinic 1.1.17 source

The original code is licensed under the [Mozilla Public License 2.0](LICENSE).
This export corresponds to source revision a993ee66e09b7dab2be959efd0b362f4a7b06c77.
The Workshop DLL SHA-256 is 981272f3a97533177bcb2f3e0e4dca03e8a4a771cd66cc196a612f0bb17e7406.
The host Assembly-CSharp.dll SHA-256 is 725cb999d019dff1ff31bed353c7f9bb8d81a7605a15de1f80f5a3a6cf7b1d05.

Build the C# project with the .NET SDK and a retail copy of Probably Stolen.
From this folder, run the following command with the path to your local game.

    dotnet build ProbablyStolenDoctor.csproj -c Release -p:GameDirectory="<game folder>"

The matching source archive from the maintainer includes the PowerShell build helper used for the release DLL.
See [audio credits](assets/AUDIO-CREDITS.md) for the monitor sample.
