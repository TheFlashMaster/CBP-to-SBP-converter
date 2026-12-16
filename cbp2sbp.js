var __getOwnPropNames = Object.getOwnPropertyNames;
var __commonJS = (cb, mod) => function __require() {
  return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
};

// node_modules/@etothepii/satisfactory-file-parser/build/parser/context/hierarchical-version-context.js
var require_hierarchical_version_context = __commonJS({
  "node_modules/@etothepii/satisfactory-file-parser/build/parser/context/hierarchical-version-context.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.HierarchyVersion = void 0;
    var HierarchyVersion;
    (function(HierarchyVersion2) {
      function CreateOnHeader(version) {
        return {
          header: version,
          level: version,
          object: version
        };
      }
      HierarchyVersion2.CreateOnHeader = CreateOnHeader;
      function SetOnLevel(context, version) {
        context.level = version ?? context.header;
        context.object = version ?? context.header;
      }
      HierarchyVersion2.SetOnLevel = SetOnLevel;
      function SetOnObject(context, version) {
        context.object = version ?? context.level;
      }
      HierarchyVersion2.SetOnObject = SetOnObject;
    })(HierarchyVersion || (exports2.HierarchyVersion = HierarchyVersion = {}));
  }
});

// node_modules/@etothepii/satisfactory-file-parser/build/parser/error/parser.error.js
var require_parser_error = __commonJS({
  "node_modules/@etothepii/satisfactory-file-parser/build/parser/error/parser.error.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.UnimplementedError = exports2.TimeoutError = exports2.CompressionLibraryError = exports2.CorruptBlueprintError = exports2.CorruptSaveError = exports2.UnsupportedVersionError = exports2.ParserError = void 0;
    var ParserError = class extends Error {
      constructor(name2, message) {
        super(message);
        this.name = name2;
      }
    };
    exports2.ParserError = ParserError;
    var UnsupportedVersionError = class extends ParserError {
      constructor(message) {
        super("UnsupportedVersionError", message ?? "This save version is not supported.");
      }
    };
    exports2.UnsupportedVersionError = UnsupportedVersionError;
    var CorruptSaveError = class extends ParserError {
      constructor(message) {
        super("CorruptSaveError", message ?? "This save data is most likely corrupt.");
      }
    };
    exports2.CorruptSaveError = CorruptSaveError;
    var CorruptBlueprintError = class extends ParserError {
      constructor(message) {
        super("CorruptBlueprintError", message ?? "This blueprint data is most likely corrupt.");
      }
    };
    exports2.CorruptBlueprintError = CorruptBlueprintError;
    var CompressionLibraryError = class extends ParserError {
      constructor(message) {
        super("CompressionLibraryError", message ?? "Failed to compress/decompress save data.");
      }
    };
    exports2.CompressionLibraryError = CompressionLibraryError;
    var TimeoutError = class extends ParserError {
      constructor(message) {
        super("TimeoutError", message ?? "Operation timed out.");
      }
    };
    exports2.TimeoutError = TimeoutError;
    var UnimplementedError = class extends ParserError {
      constructor(message) {
        super("UnimplementedError", message ?? "Unimplemented Operation.");
      }
    };
    exports2.UnimplementedError = UnimplementedError;
  }
});

// node_modules/@etothepii/satisfactory-file-parser/build/parser/satisfactory/types/structs/binary/FLocalUserNetIdBundle.js
var require_FLocalUserNetIdBundle = __commonJS({
  "node_modules/@etothepii/satisfactory-file-parser/build/parser/satisfactory/types/structs/binary/FLocalUserNetIdBundle.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.FLocalUserNetIdBundle = void 0;
    var FLocalUserNetIdBundle;
    (function(FLocalUserNetIdBundle2) {
      function read(reader) {
        return {
          accountId: reader.readString(),
          displayName: reader.readString(),
          platformName: reader.readString()
        };
      }
      FLocalUserNetIdBundle2.read = read;
      function write(writer, customVersion) {
        writer.writeString(customVersion.accountId);
        writer.writeString(customVersion.displayName);
        writer.writeString(customVersion.platformName);
      }
      FLocalUserNetIdBundle2.write = write;
    })(FLocalUserNetIdBundle || (exports2.FLocalUserNetIdBundle = FLocalUserNetIdBundle = {}));
  }
});

// node_modules/@etothepii/satisfactory-file-parser/build/parser/satisfactory/blueprint/blueprint-config-version.js
var require_blueprint_config_version = __commonJS({
  "node_modules/@etothepii/satisfactory-file-parser/build/parser/satisfactory/blueprint/blueprint-config-version.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.BlueprintConfigVersion = void 0;
    var BlueprintConfigVersion;
    (function(BlueprintConfigVersion2) {
      BlueprintConfigVersion2[BlueprintConfigVersion2["InitialVersion"] = 0] = "InitialVersion";
      BlueprintConfigVersion2[BlueprintConfigVersion2["AddedMD5Hash"] = 1] = "AddedMD5Hash";
      BlueprintConfigVersion2[BlueprintConfigVersion2["RemovedMD5Hash"] = 2] = "RemovedMD5Hash";
      BlueprintConfigVersion2[BlueprintConfigVersion2["AddedIconLibraryPath"] = 3] = "AddedIconLibraryPath";
      BlueprintConfigVersion2[BlueprintConfigVersion2["AddedLastEditedBy"] = 4] = "AddedLastEditedBy";
      BlueprintConfigVersion2[BlueprintConfigVersion2["AddedFilteredProfanityName"] = 5] = "AddedFilteredProfanityName";
      BlueprintConfigVersion2[BlueprintConfigVersion2["RemovedFilteredProfanityName"] = 6] = "RemovedFilteredProfanityName";
      BlueprintConfigVersion2[BlueprintConfigVersion2["VersionPlusOne"] = 7] = "VersionPlusOne";
      BlueprintConfigVersion2[BlueprintConfigVersion2["LatestVersion"] = 6] = "LatestVersion";
    })(BlueprintConfigVersion || (exports2.BlueprintConfigVersion = BlueprintConfigVersion = {}));
  }
});

// node_modules/@etothepii/satisfactory-file-parser/build/parser/satisfactory/save/save-custom-version.js
var require_save_custom_version = __commonJS({
  "node_modules/@etothepii/satisfactory-file-parser/build/parser/satisfactory/save/save-custom-version.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.SaveCustomVersion = void 0;
    var SaveCustomVersion;
    (function(SaveCustomVersion2) {
      SaveCustomVersion2[SaveCustomVersion2["BeforeCustomVersionWasAdded"] = 0] = "BeforeCustomVersionWasAdded";
      SaveCustomVersion2[SaveCustomVersion2["DROPPED_StoreTransform"] = 1] = "DROPPED_StoreTransform";
      SaveCustomVersion2[SaveCustomVersion2["DROPPED_ChangeObjectHeader"] = 2] = "DROPPED_ChangeObjectHeader";
      SaveCustomVersion2[SaveCustomVersion2["DROPPED_PropertyTagsAsStrings"] = 3] = "DROPPED_PropertyTagsAsStrings";
      SaveCustomVersion2[SaveCustomVersion2["DROPPED_StoreVehiclesBodyState"] = 4] = "DROPPED_StoreVehiclesBodyState";
      SaveCustomVersion2[SaveCustomVersion2["DROPPED_ActorPlacedInLevelSaved"] = 5] = "DROPPED_ActorPlacedInLevelSaved";
      SaveCustomVersion2[SaveCustomVersion2["DROPPED_MovedActorOuter"] = 6] = "DROPPED_MovedActorOuter";
      SaveCustomVersion2[SaveCustomVersion2["DROPPED_PowerConnectionComponents"] = 7] = "DROPPED_PowerConnectionComponents";
      SaveCustomVersion2[SaveCustomVersion2["DROPPED_SerializeTrainTimetable"] = 8] = "DROPPED_SerializeTrainTimetable";
      SaveCustomVersion2[SaveCustomVersion2["DROPPED_FactoryConnectionWorldToLocal"] = 9] = "DROPPED_FactoryConnectionWorldToLocal";
      SaveCustomVersion2[SaveCustomVersion2["DROPPED_CircuitObjects"] = 10] = "DROPPED_CircuitObjects";
      SaveCustomVersion2[SaveCustomVersion2["DROPPED_DockingStationSingleInventory"] = 11] = "DROPPED_DockingStationSingleInventory";
      SaveCustomVersion2[SaveCustomVersion2["DROPPED_SavingBuildShortcuts"] = 12] = "DROPPED_SavingBuildShortcuts";
      SaveCustomVersion2[SaveCustomVersion2["DROPPED_GamePhaseManagerAdded"] = 13] = "DROPPED_GamePhaseManagerAdded";
      SaveCustomVersion2[SaveCustomVersion2["DROPPED_RemovedRelativeTransformsFromConnectionComponents"] = 14] = "DROPPED_RemovedRelativeTransformsFromConnectionComponents";
      SaveCustomVersion2[SaveCustomVersion2["DROPPED_MCP_RestoreLostPawn"] = 15] = "DROPPED_MCP_RestoreLostPawn";
      SaveCustomVersion2[SaveCustomVersion2["DROPPED_WireSpanFromConnnectionComponents"] = 16] = "DROPPED_WireSpanFromConnnectionComponents";
      SaveCustomVersion2[SaveCustomVersion2["DROPPED_RenamedSaveSessionId"] = 17] = "DROPPED_RenamedSaveSessionId";
      SaveCustomVersion2[SaveCustomVersion2["ChangedGeoThermalGeneratorSaved"] = 18] = "ChangedGeoThermalGeneratorSaved";
      SaveCustomVersion2[SaveCustomVersion2["OverwriteOldRailroadData"] = 19] = "OverwriteOldRailroadData";
      SaveCustomVersion2[SaveCustomVersion2["ResetFactoryLegs"] = 20] = "ResetFactoryLegs";
      SaveCustomVersion2[SaveCustomVersion2["SaveFileIsCompressed"] = 21] = "SaveFileIsCompressed";
      SaveCustomVersion2[SaveCustomVersion2["BU3SaveCompatibility"] = 22] = "BU3SaveCompatibility";
      SaveCustomVersion2[SaveCustomVersion2["BuildingColorConversion"] = 23] = "BuildingColorConversion";
      SaveCustomVersion2[SaveCustomVersion2["RescuedFriendDoggos"] = 24] = "RescuedFriendDoggos";
      SaveCustomVersion2[SaveCustomVersion2["CheckPickedUpItems"] = 25] = "CheckPickedUpItems";
      SaveCustomVersion2[SaveCustomVersion2["PerInstanceCustomColors"] = 26] = "PerInstanceCustomColors";
      SaveCustomVersion2[SaveCustomVersion2["DoubleRampPositioning"] = 27] = "DoubleRampPositioning";
      SaveCustomVersion2[SaveCustomVersion2["TrainBlueprintClassAdded"] = 28] = "TrainBlueprintClassAdded";
      SaveCustomVersion2[SaveCustomVersion2["AddedSublevelStreaming"] = 29] = "AddedSublevelStreaming";
      SaveCustomVersion2[SaveCustomVersion2["AddedResourceSinkTrack"] = 30] = "AddedResourceSinkTrack";
      SaveCustomVersion2[SaveCustomVersion2["AddedColoringSupportToConcretePillars"] = 31] = "AddedColoringSupportToConcretePillars";
      SaveCustomVersion2[SaveCustomVersion2["AddedResourceSinkTrack2"] = 32] = "AddedResourceSinkTrack2";
      SaveCustomVersion2[SaveCustomVersion2["AddedCachedLocationsForWire"] = 33] = "AddedCachedLocationsForWire";
      SaveCustomVersion2[SaveCustomVersion2["ReworkedSplittersAndMergers"] = 34] = "ReworkedSplittersAndMergers";
      SaveCustomVersion2[SaveCustomVersion2["ReworkedProductivityMonitor"] = 35] = "ReworkedProductivityMonitor";
      SaveCustomVersion2[SaveCustomVersion2["NativizedShoppingList"] = 36] = "NativizedShoppingList";
      SaveCustomVersion2[SaveCustomVersion2["UnrealEngine5"] = 37] = "UnrealEngine5";
      SaveCustomVersion2[SaveCustomVersion2["IntroducedWorldPartition"] = 38] = "IntroducedWorldPartition";
      SaveCustomVersion2[SaveCustomVersion2["DroneActionRefactor"] = 39] = "DroneActionRefactor";
      SaveCustomVersion2[SaveCustomVersion2["MultipleWireMeshRefactor"] = 40] = "MultipleWireMeshRefactor";
      SaveCustomVersion2[SaveCustomVersion2["SwitchTo64BitSaveArchive"] = 41] = "SwitchTo64BitSaveArchive";
      SaveCustomVersion2[SaveCustomVersion2["ResetBrokenBlueprintSplines"] = 42] = "ResetBrokenBlueprintSplines";
      SaveCustomVersion2[SaveCustomVersion2["RefactoredInventoryItemState"] = 43] = "RefactoredInventoryItemState";
      SaveCustomVersion2[SaveCustomVersion2["AddedPaintFinishes"] = 44] = "AddedPaintFinishes";
      SaveCustomVersion2[SaveCustomVersion2["NormalizeChainSplineArriveAndLeave"] = 45] = "NormalizeChainSplineArriveAndLeave";
      SaveCustomVersion2[SaveCustomVersion2["Version1"] = 46] = "Version1";
      SaveCustomVersion2[SaveCustomVersion2["PoleRefactor"] = 47] = "PoleRefactor";
      SaveCustomVersion2[SaveCustomVersion2["LightweightBuildableSubsystemWritesRuntimeVersion"] = 48] = "LightweightBuildableSubsystemWritesRuntimeVersion";
      SaveCustomVersion2[SaveCustomVersion2["SerializeObjectFlags"] = 49] = "SerializeObjectFlags";
      SaveCustomVersion2[SaveCustomVersion2["BackToBackRailroadSwitches"] = 50] = "BackToBackRailroadSwitches";
      SaveCustomVersion2[SaveCustomVersion2["SerializePerStreamableLevelTOCVersion"] = 51] = "SerializePerStreamableLevelTOCVersion";
      SaveCustomVersion2[SaveCustomVersion2["RailroadTrackConnectionCleanup"] = 52] = "RailroadTrackConnectionCleanup";
      SaveCustomVersion2[SaveCustomVersion2["SerializeDataPackageVersionAndCustomVersions"] = 53] = "SerializeDataPackageVersionAndCustomVersions";
      SaveCustomVersion2[SaveCustomVersion2["DROPPED_RailroadSubsystemThirdRailConnectionsCleanup"] = 54] = "DROPPED_RailroadSubsystemThirdRailConnectionsCleanup";
      SaveCustomVersion2[SaveCustomVersion2["RailroadSubsystemThirdRailConnectionsCleanupRedone"] = 55] = "RailroadSubsystemThirdRailConnectionsCleanupRedone";
      SaveCustomVersion2[SaveCustomVersion2["UnlockAvailableItemDescriptorsForPickedUpItems"] = 56] = "UnlockAvailableItemDescriptorsForPickedUpItems";
      SaveCustomVersion2[SaveCustomVersion2["NewPlayerInfoHandleSerializationFormat"] = 57] = "NewPlayerInfoHandleSerializationFormat";
      SaveCustomVersion2[SaveCustomVersion2["FixNewPlayerInfoHandleSerializationFormat"] = 58] = "FixNewPlayerInfoHandleSerializationFormat";
      SaveCustomVersion2[SaveCustomVersion2["VersionPlusOne"] = 59] = "VersionPlusOne";
      SaveCustomVersion2[SaveCustomVersion2["LatestVersion"] = 58] = "LatestVersion";
    })(SaveCustomVersion || (exports2.SaveCustomVersion = SaveCustomVersion = {}));
  }
});

// node_modules/@etothepii/satisfactory-file-parser/build/parser/satisfactory/types/structs/binary/FPlayerInfoHandle.js
var require_FPlayerInfoHandle = __commonJS({
  "node_modules/@etothepii/satisfactory-file-parser/build/parser/satisfactory/types/structs/binary/FPlayerInfoHandle.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.FPlayerInfoHandle = void 0;
    var blueprint_config_version_1 = require_blueprint_config_version();
    var save_custom_version_1 = require_save_custom_version();
    var FPlayerInfoHandle;
    (function(FPlayerInfoHandle2) {
      function read(reader) {
        const handle = {
          serviceProvider: 0,
          playerInfoTableIndex: 0
        };
        if (reader.context.saveVersion.object < save_custom_version_1.SaveCustomVersion.NewPlayerInfoHandleSerializationFormat) {
          handle.serviceProvider = reader.readUint8();
          handle.playerInfoTableIndex = reader.readUint8();
        } else if (reader.context.saveVersion.object >= save_custom_version_1.SaveCustomVersion.NewPlayerInfoHandleSerializationFormat || reader.context.blueprintConfigVersion >= blueprint_config_version_1.BlueprintConfigVersion.RemovedFilteredProfanityName) {
          handle.serviceProvider = reader.readUint8();
          handle.playerInfoTableIndex = reader.readInt32();
        }
        return handle;
      }
      FPlayerInfoHandle2.read = read;
      function write(writer, handle) {
        if (writer.context.saveVersion.object < save_custom_version_1.SaveCustomVersion.NewPlayerInfoHandleSerializationFormat) {
          writer.writeUint8(handle.serviceProvider);
          writer.writeUint8(handle.playerInfoTableIndex);
        } else if (writer.context.saveVersion.object >= save_custom_version_1.SaveCustomVersion.NewPlayerInfoHandleSerializationFormat) {
          writer.writeUint8(handle.serviceProvider);
          writer.writeInt32(handle.playerInfoTableIndex);
        }
      }
      FPlayerInfoHandle2.write = write;
    })(FPlayerInfoHandle || (exports2.FPlayerInfoHandle = FPlayerInfoHandle = {}));
  }
});

// node_modules/@etothepii/satisfactory-file-parser/build/parser/satisfactory/types/structs/col4.js
var require_col4 = __commonJS({
  "node_modules/@etothepii/satisfactory-file-parser/build/parser/satisfactory/types/structs/col4.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.col4 = void 0;
    var col4;
    (function(col42) {
      col42.SerializeRGBA = (writer, value) => {
        writer.writeFloat32(value.r);
        writer.writeFloat32(value.g);
        writer.writeFloat32(value.b);
        writer.writeFloat32(value.a);
      };
      col42.ParseRGBA = (reader) => {
        return {
          r: reader.readFloat32(),
          g: reader.readFloat32(),
          b: reader.readFloat32(),
          a: reader.readFloat32()
        };
      };
      col42.SerializeBGRA = (writer, value) => {
        writer.writeByte(value.b);
        writer.writeByte(value.g);
        writer.writeByte(value.r);
        writer.writeByte(value.a);
      };
      col42.ParseBGRA = (reader) => {
        return {
          b: reader.readByte(),
          g: reader.readByte(),
          r: reader.readByte(),
          a: reader.readByte()
        };
      };
    })(col4 || (exports2.col4 = col4 = {}));
  }
});

// node_modules/@etothepii/satisfactory-file-parser/build/parser/satisfactory/blueprint/blueprint-config.js
var require_blueprint_config = __commonJS({
  "node_modules/@etothepii/satisfactory-file-parser/build/parser/satisfactory/blueprint/blueprint-config.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.BlueprintConfig = void 0;
    var FLocalUserNetIdBundle_1 = require_FLocalUserNetIdBundle();
    var FPlayerInfoHandle_1 = require_FPlayerInfoHandle();
    var col4_1 = require_col4();
    var blueprint_config_version_1 = require_blueprint_config_version();
    var BlueprintConfig;
    (function(BlueprintConfig2) {
      BlueprintConfig2.Parse = (reader) => {
        const configVersion = reader.readInt32();
        const description = reader.readString();
        const iconID = reader.readInt32();
        const color = col4_1.col4.ParseRGBA(reader);
        reader.context.blueprintConfigVersion = configVersion;
        const config = {
          configVersion,
          description,
          color,
          iconID
        };
        if (reader.context.blueprintConfigVersion >= blueprint_config_version_1.BlueprintConfigVersion.AddedIconLibraryPath) {
          config.referencedIconLibrary = reader.readString();
          config.iconLibraryType = reader.readString();
        }
        if (reader.context.blueprintConfigVersion == blueprint_config_version_1.BlueprintConfigVersion.AddedLastEditedBy) {
          const count = reader.readInt32();
          config.lastEditedByLegacy = [];
          for (let i = 0; i < count; i++) {
            config.lastEditedByLegacy.push(FLocalUserNetIdBundle_1.FLocalUserNetIdBundle.read(reader));
          }
        } else if (reader.context.blueprintConfigVersion >= blueprint_config_version_1.BlueprintConfigVersion.RemovedFilteredProfanityName) {
          config.lastEditedBy = FPlayerInfoHandle_1.FPlayerInfoHandle.read(reader);
        }
        return config;
      };
      BlueprintConfig2.Serialize = (writer, config) => {
        writer.writeInt32(config.configVersion);
        writer.writeString(config.description);
        writer.writeInt32(config.iconID);
        col4_1.col4.SerializeRGBA(writer, config.color);
        if (config.configVersion >= blueprint_config_version_1.BlueprintConfigVersion.AddedIconLibraryPath) {
          writer.writeString(config.referencedIconLibrary ?? "");
          writer.writeString(config.iconLibraryType ?? "");
        }
        if (config.configVersion == blueprint_config_version_1.BlueprintConfigVersion.AddedLastEditedBy) {
          writer.writeInt32(config.lastEditedByLegacy.length);
          for (const account of config.lastEditedByLegacy) {
            FLocalUserNetIdBundle_1.FLocalUserNetIdBundle.write(writer, account);
          }
        } else if (config.configVersion >= blueprint_config_version_1.BlueprintConfigVersion.RemovedFilteredProfanityName) {
          FPlayerInfoHandle_1.FPlayerInfoHandle.write(writer, config.lastEditedBy);
        }
      };
    })(BlueprintConfig || (exports2.BlueprintConfig = BlueprintConfig = {}));
  }
});

// node_modules/@etothepii/satisfactory-file-parser/build/parser/satisfactory/types/structs/binary/GUID.js
var require_GUID = __commonJS({
  "node_modules/@etothepii/satisfactory-file-parser/build/parser/satisfactory/types/structs/binary/GUID.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.GUID = void 0;
    var GUID;
    (function(GUID2) {
      GUID2.read = (reader) => {
        return [
          reader.readUint32(),
          reader.readUint32(),
          reader.readUint32(),
          reader.readUint32()
        ];
      };
      GUID2.write = (writer, guid) => {
        writer.writeUint32(guid[0]);
        writer.writeUint32(guid[1]);
        writer.writeUint32(guid[2]);
        writer.writeUint32(guid[3]);
      };
    })(GUID || (exports2.GUID = GUID = {}));
  }
});

// node_modules/@etothepii/satisfactory-file-parser/build/parser/satisfactory/types/structs/binary/FCustomVersion.js
var require_FCustomVersion = __commonJS({
  "node_modules/@etothepii/satisfactory-file-parser/build/parser/satisfactory/types/structs/binary/FCustomVersion.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.FCustomVersion = void 0;
    var GUID_1 = require_GUID();
    var FCustomVersion;
    (function(FCustomVersion2) {
      function read(reader) {
        return {
          guid: GUID_1.GUID.read(reader),
          version: reader.readInt32()
        };
      }
      FCustomVersion2.read = read;
      function write(writer, customVersion) {
        GUID_1.GUID.write(writer, customVersion.guid);
        writer.writeInt32(customVersion.version);
      }
      FCustomVersion2.write = write;
    })(FCustomVersion || (exports2.FCustomVersion = FCustomVersion = {}));
  }
});

// node_modules/@etothepii/satisfactory-file-parser/build/parser/satisfactory/types/structs/binary/FCustomVersionContainer.js
var require_FCustomVersionContainer = __commonJS({
  "node_modules/@etothepii/satisfactory-file-parser/build/parser/satisfactory/types/structs/binary/FCustomVersionContainer.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.FCustomVersionContainer = void 0;
    var FCustomVersion_1 = require_FCustomVersion();
    var FCustomVersionContainer;
    (function(FCustomVersionContainer2) {
      FCustomVersionContainer2.read = (reader) => {
        const count = reader.readInt32();
        const versions = new Array(count).fill(0).map((element) => FCustomVersion_1.FCustomVersion.read(reader));
        return {
          versions
        };
      };
      FCustomVersionContainer2.write = (writer, customVersionContainer) => {
        writer.writeInt32(customVersionContainer.versions.length);
        for (const version of customVersionContainer.versions) {
          FCustomVersion_1.FCustomVersion.write(writer, version);
        }
      };
    })(FCustomVersionContainer || (exports2.FCustomVersionContainer = FCustomVersionContainer = {}));
  }
});

// node_modules/@etothepii/satisfactory-file-parser/build/parser/satisfactory/types/structs/binary/FEngineVersion.js
var require_FEngineVersion = __commonJS({
  "node_modules/@etothepii/satisfactory-file-parser/build/parser/satisfactory/types/structs/binary/FEngineVersion.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.FEngineVersion = void 0;
    var FEngineVersion;
    (function(FEngineVersion2) {
      FEngineVersion2.read = (reader) => {
        return {
          major: reader.readUint16(),
          minor: reader.readUint16(),
          patch: reader.readUint16(),
          changelist: reader.readUint32(),
          branch: reader.readString()
        };
      };
      FEngineVersion2.write = (writer, engineVersion) => {
        writer.writeUint16(engineVersion.major);
        writer.writeUint16(engineVersion.minor);
        writer.writeUint16(engineVersion.patch);
        writer.writeUint32(engineVersion.changelist);
        writer.writeString(engineVersion.branch);
      };
    })(FEngineVersion || (exports2.FEngineVersion = FEngineVersion = {}));
  }
});

// node_modules/@etothepii/satisfactory-file-parser/build/parser/satisfactory/types/structs/binary/FPackageFileVersion.js
var require_FPackageFileVersion = __commonJS({
  "node_modules/@etothepii/satisfactory-file-parser/build/parser/satisfactory/types/structs/binary/FPackageFileVersion.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.FPackageFileVersion = void 0;
    var FPackageFileVersion;
    (function(FPackageFileVersion2) {
      FPackageFileVersion2.read = (reader) => {
        return {
          ue4Version: reader.readInt32(),
          ue5Version: reader.readInt32()
        };
      };
      FPackageFileVersion2.write = (writer, packageFileVersion) => {
        writer.writeInt32(packageFileVersion.ue4Version);
        writer.writeInt32(packageFileVersion.ue5Version);
      };
    })(FPackageFileVersion || (exports2.FPackageFileVersion = FPackageFileVersion = {}));
  }
});

// node_modules/@etothepii/satisfactory-file-parser/build/parser/satisfactory/types/structs/binary/FSaveObjectVersionData.js
var require_FSaveObjectVersionData = __commonJS({
  "node_modules/@etothepii/satisfactory-file-parser/build/parser/satisfactory/types/structs/binary/FSaveObjectVersionData.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.FSaveObjectVersionData = void 0;
    var FCustomVersionContainer_1 = require_FCustomVersionContainer();
    var FEngineVersion_1 = require_FEngineVersion();
    var FPackageFileVersion_1 = require_FPackageFileVersion();
    var FSaveObjectVersionData;
    (function(FSaveObjectVersionData2) {
      FSaveObjectVersionData2.read = (reader) => {
        return {
          saveObjectVersionDataVersion: reader.readUint32(),
          packageFileVersion: FPackageFileVersion_1.FPackageFileVersion.read(reader),
          licenceVersion: reader.readInt32(),
          engineVersion: FEngineVersion_1.FEngineVersion.read(reader),
          customVersionContainer: FCustomVersionContainer_1.FCustomVersionContainer.read(reader)
        };
      };
      FSaveObjectVersionData2.write = (writer, data) => {
        writer.writeUint32(data.saveObjectVersionDataVersion);
        FPackageFileVersion_1.FPackageFileVersion.write(writer, data.packageFileVersion);
        writer.writeInt32(data.licenceVersion);
        FEngineVersion_1.FEngineVersion.write(writer, data.engineVersion);
        FCustomVersionContainer_1.FCustomVersionContainer.write(writer, data.customVersionContainer);
      };
    })(FSaveObjectVersionData || (exports2.FSaveObjectVersionData = FSaveObjectVersionData = {}));
  }
});

// node_modules/@etothepii/satisfactory-file-parser/build/parser/satisfactory/types/structs/ObjectReference.js
var require_ObjectReference = __commonJS({
  "node_modules/@etothepii/satisfactory-file-parser/build/parser/satisfactory/types/structs/ObjectReference.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.ObjectReference = void 0;
    var ObjectReference;
    (function(ObjectReference2) {
      ObjectReference2.read = (reader) => {
        return {
          levelName: reader.readString(),
          pathName: reader.readString()
        };
      };
      ObjectReference2.write = (writer, ref) => {
        writer.writeString(ref.levelName);
        writer.writeString(ref.pathName);
      };
      ObjectReference2.IsEqual = (ref1, ref2) => ref1.levelName === ref2.levelName && ref1.pathName === ref2.pathName;
    })(ObjectReference || (exports2.ObjectReference = ObjectReference = {}));
  }
});

// node_modules/@etothepii/satisfactory-file-parser/build/parser/satisfactory/types/structs/vec2.js
var require_vec2 = __commonJS({
  "node_modules/@etothepii/satisfactory-file-parser/build/parser/satisfactory/types/structs/vec2.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.vec2 = void 0;
    var vec2;
    (function(vec22) {
      vec22.Parse = (reader) => {
        return {
          x: reader.readDouble(),
          y: reader.readDouble()
        };
      };
      vec22.Serialize = (writer, vec) => {
        writer.writeDouble(vec.x);
        writer.writeDouble(vec.y);
      };
      vec22.ParseF = (reader) => {
        return {
          x: reader.readFloat32(),
          y: reader.readFloat32()
        };
      };
      vec22.SerializeF = (writer, vec) => {
        writer.writeFloat32(vec.x);
        writer.writeFloat32(vec.y);
      };
    })(vec2 || (exports2.vec2 = vec2 = {}));
  }
});

// node_modules/@etothepii/satisfactory-file-parser/build/parser/satisfactory/types/structs/vec3.js
var require_vec3 = __commonJS({
  "node_modules/@etothepii/satisfactory-file-parser/build/parser/satisfactory/types/structs/vec3.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.vec3 = void 0;
    var vec2_1 = require_vec2();
    var vec3;
    (function(vec32) {
      vec32.Parse = (reader) => {
        return {
          ...vec2_1.vec2.Parse(reader),
          z: reader.readDouble()
        };
      };
      vec32.Serialize = (writer, vec) => {
        vec2_1.vec2.Serialize(writer, vec);
        writer.writeDouble(vec.z);
      };
      vec32.ParseInt = (reader) => {
        return {
          x: reader.readInt32(),
          y: reader.readInt32(),
          z: reader.readInt32()
        };
      };
      vec32.SerializeInt = (writer, vec) => {
        writer.writeInt32(vec.x);
        writer.writeInt32(vec.y);
        writer.writeInt32(vec.z);
      };
      vec32.ParseF = (reader) => {
        return {
          ...vec2_1.vec2.ParseF(reader),
          z: reader.readFloat32()
        };
      };
      vec32.SerializeF = (writer, vec) => {
        vec2_1.vec2.SerializeF(writer, vec);
        writer.writeFloat32(vec.z);
      };
      vec32.sub = (other, vec) => ({ x: other.x - vec.x, y: other.y - vec.y, z: other.z - vec.z });
      vec32.add = (vec, other) => ({ x: vec.x + other.x, y: vec.y + other.y, z: vec.z + other.z });
      vec32.length = (vec) => Math.sqrt(vec.x ** 2 + vec.y ** 2 + vec.z ** 2);
      vec32.mult = (vec, scale) => ({ x: vec.x * scale, y: vec.y * scale, z: vec.z * scale });
      vec32.norm = (vec) => vec32.mult(vec, 1 / vec32.length(vec));
    })(vec3 || (exports2.vec3 = vec3 = {}));
  }
});

// node_modules/@etothepii/satisfactory-file-parser/build/parser/satisfactory/blueprint/blueprint-header.js
var require_blueprint_header = __commonJS({
  "node_modules/@etothepii/satisfactory-file-parser/build/parser/satisfactory/blueprint/blueprint-header.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.BlueprintHeader = void 0;
    var hierarchical_version_context_1 = require_hierarchical_version_context();
    var save_custom_version_1 = require_save_custom_version();
    var FSaveObjectVersionData_1 = require_FSaveObjectVersionData();
    var ObjectReference_1 = require_ObjectReference();
    var vec3_1 = require_vec3();
    var BlueprintHeader;
    (function(BlueprintHeader2) {
      BlueprintHeader2.Parse = (reader) => {
        const headerVersion = reader.readInt32();
        const saveVersion = reader.readInt32();
        const buildVersion = reader.readInt32();
        const designerDimension = vec3_1.vec3.ParseInt(reader);
        reader.context.headerVersion = headerVersion;
        reader.context.saveVersion = {
          header: saveVersion,
          level: saveVersion,
          object: saveVersion
        };
        reader.context.buildVersion = buildVersion;
        let itemTypeCount = reader.readInt32();
        const itemCosts = new Array(itemTypeCount).fill([{ levelName: "", pathName: "" }, 0]);
        for (let i = 0; i < itemTypeCount; i++) {
          let itemPathName = ObjectReference_1.ObjectReference.read(reader);
          let itemCount = reader.readInt32();
          itemCosts[i] = [itemPathName, itemCount];
        }
        let recipeCount = reader.readInt32();
        const recipeReferences = new Array(recipeCount).fill({ levelName: "", pathName: "" });
        for (let i = 0; i < recipeCount; i++) {
          const recipeName = ObjectReference_1.ObjectReference.read(reader);
          recipeReferences[i] = recipeName;
        }
        const header = {
          headerVersion,
          saveVersion,
          buildVersion,
          designerDimension,
          recipeReferences,
          itemCosts
        };
        if (reader.context.saveVersion.header >= save_custom_version_1.SaveCustomVersion.SerializeDataPackageVersionAndCustomVersions) {
          header.objectVersionData = FSaveObjectVersionData_1.FSaveObjectVersionData.read(reader);
          reader.context.packageFileVersionUE5 = hierarchical_version_context_1.HierarchyVersion.CreateOnHeader(header.objectVersionData.packageFileVersion.ue5Version);
        }
        return header;
      };
      BlueprintHeader2.Serialize = (writer, header) => {
        writer.writeInt32(header.headerVersion);
        writer.writeInt32(header.saveVersion);
        writer.writeInt32(header.buildVersion);
        let dimensions = [
          header.designerDimension?.x ?? 4,
          header.designerDimension?.y ?? 4,
          header.designerDimension?.z ?? 4
        ].map((dim) => dim < 4 ? 4 : dim);
        writer.writeInt32(dimensions[0]);
        writer.writeInt32(dimensions[1]);
        writer.writeInt32(dimensions[2]);
        writer.writeInt32(header.itemCosts.length);
        for (const itemCost of header.itemCosts) {
          ObjectReference_1.ObjectReference.write(writer, itemCost[0]);
          writer.writeInt32(itemCost[1]);
        }
        writer.writeInt32(header.recipeReferences.length);
        for (const recipeReference of header.recipeReferences) {
          ObjectReference_1.ObjectReference.write(writer, recipeReference);
        }
        if (writer.context.saveVersion.header >= save_custom_version_1.SaveCustomVersion.SerializeDataPackageVersionAndCustomVersions) {
          FSaveObjectVersionData_1.FSaveObjectVersionData.write(writer, header.objectVersionData);
          writer.context.packageFileVersionUE5 = hierarchical_version_context_1.HierarchyVersion.CreateOnHeader(header.objectVersionData.packageFileVersion.ue5Version);
        }
      };
    })(BlueprintHeader || (exports2.BlueprintHeader = BlueprintHeader = {}));
  }
});

// node_modules/@etothepii/satisfactory-file-parser/build/parser/byte/alignment.enum.js
var require_alignment_enum = __commonJS({
  "node_modules/@etothepii/satisfactory-file-parser/build/parser/byte/alignment.enum.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.Alignment = void 0;
    var Alignment;
    (function(Alignment2) {
      Alignment2[Alignment2["BIG_ENDIAN"] = 0] = "BIG_ENDIAN";
      Alignment2[Alignment2["LITTLE_ENDIAN"] = 1] = "LITTLE_ENDIAN";
    })(Alignment || (exports2.Alignment = Alignment = {}));
  }
});

// node_modules/@etothepii/satisfactory-file-parser/build/parser/byte/byte-reader.class.js
var require_byte_reader_class = __commonJS({
  "node_modules/@etothepii/satisfactory-file-parser/build/parser/byte/byte-reader.class.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.ByteReader = void 0;
    var parser_error_1 = require_parser_error();
    var alignment_enum_1 = require_alignment_enum();
    var ByteReader = class {
      constructor(fileBuffer, alignment) {
        this.currentByte = 0;
        this.handledByte = 0;
        this.maxByte = 0;
        this.getBufferPosition = () => this.currentByte;
        this.getBufferSlice = (begin, end) => this.bufferView.buffer.slice(begin, end);
        this.getBufferProgress = () => this.currentByte / this.bufferView.buffer.byteLength;
        this.getBufferLength = () => this.bufferView.buffer.byteLength;
        this.getBuffer = () => this.bufferView.buffer;
        this.alignment = alignment;
        this.reset(fileBuffer);
      }
      reset(newFileBuffer) {
        this.fileBuffer = newFileBuffer;
        this.bufferView = new DataView(this.fileBuffer, 0, this.fileBuffer.byteLength);
        this.maxByte = newFileBuffer.byteLength;
        this.currentByte = 0;
        this.handledByte = 0;
      }
      skipBytes(byteLength = 1) {
        this.currentByte += byteLength;
        return;
      }
      jumpTo(pos2) {
        const count = pos2 - this.getBufferPosition();
        this.skipBytes(count);
      }
      readByte() {
        return this.readUint8();
      }
      readBytes(count) {
        return new Uint8Array(new Array(count).fill(0).map((pl) => this.readByte()));
      }
      bytesToHexRepresentation(bytes) {
        return bytes.map((byte) => ("0" + byte.toString(16)).slice(-2));
      }
      readHex(byteLength, hexSeparator = " ") {
        return this.bytesToHexRepresentation(Array.from(this.readBytes(byteLength))).join(hexSeparator);
      }
      readInt8() {
        let data = this.bufferView.getInt8(this.currentByte++);
        return data;
      }
      readUint8() {
        let data = this.bufferView.getUint8(this.currentByte++);
        return data;
      }
      readInt16() {
        let data = this.bufferView.getInt16(this.currentByte, this.alignment === alignment_enum_1.Alignment.LITTLE_ENDIAN);
        this.currentByte += 2;
        return data;
      }
      readUint16() {
        let data = this.bufferView.getUint16(this.currentByte, this.alignment === alignment_enum_1.Alignment.LITTLE_ENDIAN);
        this.currentByte += 2;
        return data;
      }
      readInt32() {
        let data = this.bufferView.getInt32(this.currentByte, this.alignment === alignment_enum_1.Alignment.LITTLE_ENDIAN);
        this.currentByte += 4;
        return data;
      }
      readInt32Zero() {
        this.readInt32();
      }
      readUint32() {
        let data = this.bufferView.getUint32(this.currentByte, this.alignment === alignment_enum_1.Alignment.LITTLE_ENDIAN);
        this.currentByte += 4;
        return data;
      }
      readLong() {
        let data = this.bufferView.getBigInt64(this.currentByte, this.alignment === alignment_enum_1.Alignment.LITTLE_ENDIAN);
        this.currentByte += 8;
        return data;
      }
      readInt64() {
        return this.readLong();
      }
      readUint64() {
        let data = this.bufferView.getBigUint64(this.currentByte, this.alignment === alignment_enum_1.Alignment.LITTLE_ENDIAN);
        this.currentByte += 8;
        return data;
      }
      readFloat32() {
        let data = this.bufferView.getFloat32(this.currentByte, this.alignment === alignment_enum_1.Alignment.LITTLE_ENDIAN);
        this.currentByte += 4;
        return data;
      }
      readDouble() {
        let data = this.bufferView.getFloat64(this.currentByte, this.alignment === alignment_enum_1.Alignment.LITTLE_ENDIAN);
        this.currentByte += 8;
        return data;
      }
      readString() {
        let strLength = this.readInt32();
        if (strLength === 0) {
          return "";
        }
        if (strLength > this.bufferView.buffer.byteLength - this.currentByte) {
          let errorMessage = `Cannot read string of length ${strLength} at position ${this.currentByte} as it exceeds the end at ${this.bufferView.buffer.byteLength}`;
          throw new Error(errorMessage);
        }
        if (strLength < 0) {
          const string = new Array(-strLength - 1).fill("").map((c) => String.fromCodePoint(this.readUint16()));
          this.currentByte += 2;
          return string.join("");
        }
        try {
          const string = new Array(strLength - 1).fill("").map((c) => String.fromCodePoint(this.readUint8()));
          this.currentByte += 1;
          return string.join("");
        } catch (error) {
          throw new parser_error_1.CorruptSaveError(`Cannot read UTF8 string of length ${strLength} at position ${this.currentByte}.`);
        }
      }
    };
    exports2.ByteReader = ByteReader;
  }
});

// node_modules/@etothepii/satisfactory-file-parser/build/parser/context/context-reader.js
var require_context_reader = __commonJS({
  "node_modules/@etothepii/satisfactory-file-parser/build/parser/context/context-reader.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.ContextReader = void 0;
    var byte_reader_class_1 = require_byte_reader_class();
    var ContextReader = class extends byte_reader_class_1.ByteReader {
      constructor() {
        super(...arguments);
        this.context = {};
      }
    };
    exports2.ContextReader = ContextReader;
  }
});

// node_modules/@etothepii/satisfactory-file-parser/build/parser/unreal-engine/EUnrealEngineObjectUE5Version.js
var require_EUnrealEngineObjectUE5Version = __commonJS({
  "node_modules/@etothepii/satisfactory-file-parser/build/parser/unreal-engine/EUnrealEngineObjectUE5Version.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.EUnrealEngineObjectUE5Version = void 0;
    var EUnrealEngineObjectUE5Version;
    (function(EUnrealEngineObjectUE5Version2) {
      EUnrealEngineObjectUE5Version2[EUnrealEngineObjectUE5Version2["INITIAL_VERSION"] = 1e3] = "INITIAL_VERSION";
      EUnrealEngineObjectUE5Version2[EUnrealEngineObjectUE5Version2["NAMES_REFERENCED_FROM_EXPORT_DATA"] = 1001] = "NAMES_REFERENCED_FROM_EXPORT_DATA";
      EUnrealEngineObjectUE5Version2[EUnrealEngineObjectUE5Version2["PAYLOAD_TOC"] = 1002] = "PAYLOAD_TOC";
      EUnrealEngineObjectUE5Version2[EUnrealEngineObjectUE5Version2["OPTIONAL_RESOURCES"] = 1003] = "OPTIONAL_RESOURCES";
      EUnrealEngineObjectUE5Version2[EUnrealEngineObjectUE5Version2["LARGE_WORLD_COORDINATES"] = 1004] = "LARGE_WORLD_COORDINATES";
      EUnrealEngineObjectUE5Version2[EUnrealEngineObjectUE5Version2["REMOVE_OBJECT_EXPORT_PACKAGE_GUID"] = 1005] = "REMOVE_OBJECT_EXPORT_PACKAGE_GUID";
      EUnrealEngineObjectUE5Version2[EUnrealEngineObjectUE5Version2["TRACK_OBJECT_EXPORT_IS_INHERITED"] = 1006] = "TRACK_OBJECT_EXPORT_IS_INHERITED";
      EUnrealEngineObjectUE5Version2[EUnrealEngineObjectUE5Version2["FSOFTOBJECTPATH_REMOVE_ASSET_PATH_FNAMES"] = 1007] = "FSOFTOBJECTPATH_REMOVE_ASSET_PATH_FNAMES";
      EUnrealEngineObjectUE5Version2[EUnrealEngineObjectUE5Version2["ADD_SOFTOBJECTPATH_LIST"] = 1008] = "ADD_SOFTOBJECTPATH_LIST";
      EUnrealEngineObjectUE5Version2[EUnrealEngineObjectUE5Version2["DATA_RESOURCES"] = 1009] = "DATA_RESOURCES";
      EUnrealEngineObjectUE5Version2[EUnrealEngineObjectUE5Version2["SCRIPT_SERIALIZATION_OFFSET"] = 1010] = "SCRIPT_SERIALIZATION_OFFSET";
      EUnrealEngineObjectUE5Version2[EUnrealEngineObjectUE5Version2["PROPERTY_TAG_EXTENSION_AND_OVERRIDABLE_SERIALIZATION"] = 1011] = "PROPERTY_TAG_EXTENSION_AND_OVERRIDABLE_SERIALIZATION";
      EUnrealEngineObjectUE5Version2[EUnrealEngineObjectUE5Version2["PROPERTY_TAG_COMPLETE_TYPE_NAME"] = 1012] = "PROPERTY_TAG_COMPLETE_TYPE_NAME";
      EUnrealEngineObjectUE5Version2[EUnrealEngineObjectUE5Version2["ASSETREGISTRY_PACKAGEBUILDDEPENDENCIES"] = 1013] = "ASSETREGISTRY_PACKAGEBUILDDEPENDENCIES";
      EUnrealEngineObjectUE5Version2[EUnrealEngineObjectUE5Version2["METADATA_SERIALIZATION_OFFSET"] = 1014] = "METADATA_SERIALIZATION_OFFSET";
      EUnrealEngineObjectUE5Version2[EUnrealEngineObjectUE5Version2["VERSE_CELLS"] = 1015] = "VERSE_CELLS";
      EUnrealEngineObjectUE5Version2[EUnrealEngineObjectUE5Version2["PACKAGE_SAVED_HASH"] = 1016] = "PACKAGE_SAVED_HASH";
      EUnrealEngineObjectUE5Version2[EUnrealEngineObjectUE5Version2["OS_SUB_OBJECT_SHADOW_SERIALIZATION"] = 1017] = "OS_SUB_OBJECT_SHADOW_SERIALIZATION";
      EUnrealEngineObjectUE5Version2[EUnrealEngineObjectUE5Version2["IMPORT_TYPE_HIERARCHIES"] = 1018] = "IMPORT_TYPE_HIERARCHIES";
      EUnrealEngineObjectUE5Version2[EUnrealEngineObjectUE5Version2["AUTOMATIC_VERSION_PLUS_ONE"] = 1019] = "AUTOMATIC_VERSION_PLUS_ONE";
      EUnrealEngineObjectUE5Version2[EUnrealEngineObjectUE5Version2["AUTOMATIC_VERSION"] = 1018] = "AUTOMATIC_VERSION";
    })(EUnrealEngineObjectUE5Version || (exports2.EUnrealEngineObjectUE5Version = EUnrealEngineObjectUE5Version = {}));
  }
});

// node_modules/@etothepii/satisfactory-file-parser/node_modules/pako/lib/zlib/trees.js
var require_trees = __commonJS({
  "node_modules/@etothepii/satisfactory-file-parser/node_modules/pako/lib/zlib/trees.js"(exports2, module2) {
    "use strict";
    var Z_FIXED = 4;
    var Z_BINARY = 0;
    var Z_TEXT = 1;
    var Z_UNKNOWN = 2;
    function zero(buf) {
      let len = buf.length;
      while (--len >= 0) {
        buf[len] = 0;
      }
    }
    var STORED_BLOCK = 0;
    var STATIC_TREES = 1;
    var DYN_TREES = 2;
    var MIN_MATCH = 3;
    var MAX_MATCH = 258;
    var LENGTH_CODES = 29;
    var LITERALS = 256;
    var L_CODES = LITERALS + 1 + LENGTH_CODES;
    var D_CODES = 30;
    var BL_CODES = 19;
    var HEAP_SIZE = 2 * L_CODES + 1;
    var MAX_BITS = 15;
    var Buf_size = 16;
    var MAX_BL_BITS = 7;
    var END_BLOCK = 256;
    var REP_3_6 = 16;
    var REPZ_3_10 = 17;
    var REPZ_11_138 = 18;
    var extra_lbits = (
      /* extra bits for each length code */
      new Uint8Array([0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0])
    );
    var extra_dbits = (
      /* extra bits for each distance code */
      new Uint8Array([0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13])
    );
    var extra_blbits = (
      /* extra bits for each bit length code */
      new Uint8Array([0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 3, 7])
    );
    var bl_order = new Uint8Array([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]);
    var DIST_CODE_LEN = 512;
    var static_ltree = new Array((L_CODES + 2) * 2);
    zero(static_ltree);
    var static_dtree = new Array(D_CODES * 2);
    zero(static_dtree);
    var _dist_code = new Array(DIST_CODE_LEN);
    zero(_dist_code);
    var _length_code = new Array(MAX_MATCH - MIN_MATCH + 1);
    zero(_length_code);
    var base_length = new Array(LENGTH_CODES);
    zero(base_length);
    var base_dist = new Array(D_CODES);
    zero(base_dist);
    function StaticTreeDesc(static_tree, extra_bits, extra_base, elems, max_length) {
      this.static_tree = static_tree;
      this.extra_bits = extra_bits;
      this.extra_base = extra_base;
      this.elems = elems;
      this.max_length = max_length;
      this.has_stree = static_tree && static_tree.length;
    }
    var static_l_desc;
    var static_d_desc;
    var static_bl_desc;
    function TreeDesc(dyn_tree, stat_desc) {
      this.dyn_tree = dyn_tree;
      this.max_code = 0;
      this.stat_desc = stat_desc;
    }
    var d_code = (dist) => {
      return dist < 256 ? _dist_code[dist] : _dist_code[256 + (dist >>> 7)];
    };
    var put_short = (s, w) => {
      s.pending_buf[s.pending++] = w & 255;
      s.pending_buf[s.pending++] = w >>> 8 & 255;
    };
    var send_bits = (s, value, length) => {
      if (s.bi_valid > Buf_size - length) {
        s.bi_buf |= value << s.bi_valid & 65535;
        put_short(s, s.bi_buf);
        s.bi_buf = value >> Buf_size - s.bi_valid;
        s.bi_valid += length - Buf_size;
      } else {
        s.bi_buf |= value << s.bi_valid & 65535;
        s.bi_valid += length;
      }
    };
    var send_code = (s, c, tree) => {
      send_bits(
        s,
        tree[c * 2],
        tree[c * 2 + 1]
        /*.Len*/
      );
    };
    var bi_reverse = (code, len) => {
      let res = 0;
      do {
        res |= code & 1;
        code >>>= 1;
        res <<= 1;
      } while (--len > 0);
      return res >>> 1;
    };
    var bi_flush = (s) => {
      if (s.bi_valid === 16) {
        put_short(s, s.bi_buf);
        s.bi_buf = 0;
        s.bi_valid = 0;
      } else if (s.bi_valid >= 8) {
        s.pending_buf[s.pending++] = s.bi_buf & 255;
        s.bi_buf >>= 8;
        s.bi_valid -= 8;
      }
    };
    var gen_bitlen = (s, desc) => {
      const tree = desc.dyn_tree;
      const max_code = desc.max_code;
      const stree = desc.stat_desc.static_tree;
      const has_stree = desc.stat_desc.has_stree;
      const extra = desc.stat_desc.extra_bits;
      const base = desc.stat_desc.extra_base;
      const max_length = desc.stat_desc.max_length;
      let h;
      let n, m;
      let bits;
      let xbits;
      let f;
      let overflow = 0;
      for (bits = 0; bits <= MAX_BITS; bits++) {
        s.bl_count[bits] = 0;
      }
      tree[s.heap[s.heap_max] * 2 + 1] = 0;
      for (h = s.heap_max + 1; h < HEAP_SIZE; h++) {
        n = s.heap[h];
        bits = tree[tree[n * 2 + 1] * 2 + 1] + 1;
        if (bits > max_length) {
          bits = max_length;
          overflow++;
        }
        tree[n * 2 + 1] = bits;
        if (n > max_code) {
          continue;
        }
        s.bl_count[bits]++;
        xbits = 0;
        if (n >= base) {
          xbits = extra[n - base];
        }
        f = tree[n * 2];
        s.opt_len += f * (bits + xbits);
        if (has_stree) {
          s.static_len += f * (stree[n * 2 + 1] + xbits);
        }
      }
      if (overflow === 0) {
        return;
      }
      do {
        bits = max_length - 1;
        while (s.bl_count[bits] === 0) {
          bits--;
        }
        s.bl_count[bits]--;
        s.bl_count[bits + 1] += 2;
        s.bl_count[max_length]--;
        overflow -= 2;
      } while (overflow > 0);
      for (bits = max_length; bits !== 0; bits--) {
        n = s.bl_count[bits];
        while (n !== 0) {
          m = s.heap[--h];
          if (m > max_code) {
            continue;
          }
          if (tree[m * 2 + 1] !== bits) {
            s.opt_len += (bits - tree[m * 2 + 1]) * tree[m * 2];
            tree[m * 2 + 1] = bits;
          }
          n--;
        }
      }
    };
    var gen_codes = (tree, max_code, bl_count) => {
      const next_code = new Array(MAX_BITS + 1);
      let code = 0;
      let bits;
      let n;
      for (bits = 1; bits <= MAX_BITS; bits++) {
        code = code + bl_count[bits - 1] << 1;
        next_code[bits] = code;
      }
      for (n = 0; n <= max_code; n++) {
        let len = tree[n * 2 + 1];
        if (len === 0) {
          continue;
        }
        tree[n * 2] = bi_reverse(next_code[len]++, len);
      }
    };
    var tr_static_init = () => {
      let n;
      let bits;
      let length;
      let code;
      let dist;
      const bl_count = new Array(MAX_BITS + 1);
      length = 0;
      for (code = 0; code < LENGTH_CODES - 1; code++) {
        base_length[code] = length;
        for (n = 0; n < 1 << extra_lbits[code]; n++) {
          _length_code[length++] = code;
        }
      }
      _length_code[length - 1] = code;
      dist = 0;
      for (code = 0; code < 16; code++) {
        base_dist[code] = dist;
        for (n = 0; n < 1 << extra_dbits[code]; n++) {
          _dist_code[dist++] = code;
        }
      }
      dist >>= 7;
      for (; code < D_CODES; code++) {
        base_dist[code] = dist << 7;
        for (n = 0; n < 1 << extra_dbits[code] - 7; n++) {
          _dist_code[256 + dist++] = code;
        }
      }
      for (bits = 0; bits <= MAX_BITS; bits++) {
        bl_count[bits] = 0;
      }
      n = 0;
      while (n <= 143) {
        static_ltree[n * 2 + 1] = 8;
        n++;
        bl_count[8]++;
      }
      while (n <= 255) {
        static_ltree[n * 2 + 1] = 9;
        n++;
        bl_count[9]++;
      }
      while (n <= 279) {
        static_ltree[n * 2 + 1] = 7;
        n++;
        bl_count[7]++;
      }
      while (n <= 287) {
        static_ltree[n * 2 + 1] = 8;
        n++;
        bl_count[8]++;
      }
      gen_codes(static_ltree, L_CODES + 1, bl_count);
      for (n = 0; n < D_CODES; n++) {
        static_dtree[n * 2 + 1] = 5;
        static_dtree[n * 2] = bi_reverse(n, 5);
      }
      static_l_desc = new StaticTreeDesc(static_ltree, extra_lbits, LITERALS + 1, L_CODES, MAX_BITS);
      static_d_desc = new StaticTreeDesc(static_dtree, extra_dbits, 0, D_CODES, MAX_BITS);
      static_bl_desc = new StaticTreeDesc(new Array(0), extra_blbits, 0, BL_CODES, MAX_BL_BITS);
    };
    var init_block = (s) => {
      let n;
      for (n = 0; n < L_CODES; n++) {
        s.dyn_ltree[n * 2] = 0;
      }
      for (n = 0; n < D_CODES; n++) {
        s.dyn_dtree[n * 2] = 0;
      }
      for (n = 0; n < BL_CODES; n++) {
        s.bl_tree[n * 2] = 0;
      }
      s.dyn_ltree[END_BLOCK * 2] = 1;
      s.opt_len = s.static_len = 0;
      s.sym_next = s.matches = 0;
    };
    var bi_windup = (s) => {
      if (s.bi_valid > 8) {
        put_short(s, s.bi_buf);
      } else if (s.bi_valid > 0) {
        s.pending_buf[s.pending++] = s.bi_buf;
      }
      s.bi_buf = 0;
      s.bi_valid = 0;
    };
    var smaller = (tree, n, m, depth) => {
      const _n2 = n * 2;
      const _m2 = m * 2;
      return tree[_n2] < tree[_m2] || tree[_n2] === tree[_m2] && depth[n] <= depth[m];
    };
    var pqdownheap = (s, tree, k) => {
      const v = s.heap[k];
      let j = k << 1;
      while (j <= s.heap_len) {
        if (j < s.heap_len && smaller(tree, s.heap[j + 1], s.heap[j], s.depth)) {
          j++;
        }
        if (smaller(tree, v, s.heap[j], s.depth)) {
          break;
        }
        s.heap[k] = s.heap[j];
        k = j;
        j <<= 1;
      }
      s.heap[k] = v;
    };
    var compress_block = (s, ltree, dtree) => {
      let dist;
      let lc;
      let sx = 0;
      let code;
      let extra;
      if (s.sym_next !== 0) {
        do {
          dist = s.pending_buf[s.sym_buf + sx++] & 255;
          dist += (s.pending_buf[s.sym_buf + sx++] & 255) << 8;
          lc = s.pending_buf[s.sym_buf + sx++];
          if (dist === 0) {
            send_code(s, lc, ltree);
          } else {
            code = _length_code[lc];
            send_code(s, code + LITERALS + 1, ltree);
            extra = extra_lbits[code];
            if (extra !== 0) {
              lc -= base_length[code];
              send_bits(s, lc, extra);
            }
            dist--;
            code = d_code(dist);
            send_code(s, code, dtree);
            extra = extra_dbits[code];
            if (extra !== 0) {
              dist -= base_dist[code];
              send_bits(s, dist, extra);
            }
          }
        } while (sx < s.sym_next);
      }
      send_code(s, END_BLOCK, ltree);
    };
    var build_tree = (s, desc) => {
      const tree = desc.dyn_tree;
      const stree = desc.stat_desc.static_tree;
      const has_stree = desc.stat_desc.has_stree;
      const elems = desc.stat_desc.elems;
      let n, m;
      let max_code = -1;
      let node;
      s.heap_len = 0;
      s.heap_max = HEAP_SIZE;
      for (n = 0; n < elems; n++) {
        if (tree[n * 2] !== 0) {
          s.heap[++s.heap_len] = max_code = n;
          s.depth[n] = 0;
        } else {
          tree[n * 2 + 1] = 0;
        }
      }
      while (s.heap_len < 2) {
        node = s.heap[++s.heap_len] = max_code < 2 ? ++max_code : 0;
        tree[node * 2] = 1;
        s.depth[node] = 0;
        s.opt_len--;
        if (has_stree) {
          s.static_len -= stree[node * 2 + 1];
        }
      }
      desc.max_code = max_code;
      for (n = s.heap_len >> 1; n >= 1; n--) {
        pqdownheap(s, tree, n);
      }
      node = elems;
      do {
        n = s.heap[
          1
          /*SMALLEST*/
        ];
        s.heap[
          1
          /*SMALLEST*/
        ] = s.heap[s.heap_len--];
        pqdownheap(
          s,
          tree,
          1
          /*SMALLEST*/
        );
        m = s.heap[
          1
          /*SMALLEST*/
        ];
        s.heap[--s.heap_max] = n;
        s.heap[--s.heap_max] = m;
        tree[node * 2] = tree[n * 2] + tree[m * 2];
        s.depth[node] = (s.depth[n] >= s.depth[m] ? s.depth[n] : s.depth[m]) + 1;
        tree[n * 2 + 1] = tree[m * 2 + 1] = node;
        s.heap[
          1
          /*SMALLEST*/
        ] = node++;
        pqdownheap(
          s,
          tree,
          1
          /*SMALLEST*/
        );
      } while (s.heap_len >= 2);
      s.heap[--s.heap_max] = s.heap[
        1
        /*SMALLEST*/
      ];
      gen_bitlen(s, desc);
      gen_codes(tree, max_code, s.bl_count);
    };
    var scan_tree = (s, tree, max_code) => {
      let n;
      let prevlen = -1;
      let curlen;
      let nextlen = tree[0 * 2 + 1];
      let count = 0;
      let max_count = 7;
      let min_count = 4;
      if (nextlen === 0) {
        max_count = 138;
        min_count = 3;
      }
      tree[(max_code + 1) * 2 + 1] = 65535;
      for (n = 0; n <= max_code; n++) {
        curlen = nextlen;
        nextlen = tree[(n + 1) * 2 + 1];
        if (++count < max_count && curlen === nextlen) {
          continue;
        } else if (count < min_count) {
          s.bl_tree[curlen * 2] += count;
        } else if (curlen !== 0) {
          if (curlen !== prevlen) {
            s.bl_tree[curlen * 2]++;
          }
          s.bl_tree[REP_3_6 * 2]++;
        } else if (count <= 10) {
          s.bl_tree[REPZ_3_10 * 2]++;
        } else {
          s.bl_tree[REPZ_11_138 * 2]++;
        }
        count = 0;
        prevlen = curlen;
        if (nextlen === 0) {
          max_count = 138;
          min_count = 3;
        } else if (curlen === nextlen) {
          max_count = 6;
          min_count = 3;
        } else {
          max_count = 7;
          min_count = 4;
        }
      }
    };
    var send_tree = (s, tree, max_code) => {
      let n;
      let prevlen = -1;
      let curlen;
      let nextlen = tree[0 * 2 + 1];
      let count = 0;
      let max_count = 7;
      let min_count = 4;
      if (nextlen === 0) {
        max_count = 138;
        min_count = 3;
      }
      for (n = 0; n <= max_code; n++) {
        curlen = nextlen;
        nextlen = tree[(n + 1) * 2 + 1];
        if (++count < max_count && curlen === nextlen) {
          continue;
        } else if (count < min_count) {
          do {
            send_code(s, curlen, s.bl_tree);
          } while (--count !== 0);
        } else if (curlen !== 0) {
          if (curlen !== prevlen) {
            send_code(s, curlen, s.bl_tree);
            count--;
          }
          send_code(s, REP_3_6, s.bl_tree);
          send_bits(s, count - 3, 2);
        } else if (count <= 10) {
          send_code(s, REPZ_3_10, s.bl_tree);
          send_bits(s, count - 3, 3);
        } else {
          send_code(s, REPZ_11_138, s.bl_tree);
          send_bits(s, count - 11, 7);
        }
        count = 0;
        prevlen = curlen;
        if (nextlen === 0) {
          max_count = 138;
          min_count = 3;
        } else if (curlen === nextlen) {
          max_count = 6;
          min_count = 3;
        } else {
          max_count = 7;
          min_count = 4;
        }
      }
    };
    var build_bl_tree = (s) => {
      let max_blindex;
      scan_tree(s, s.dyn_ltree, s.l_desc.max_code);
      scan_tree(s, s.dyn_dtree, s.d_desc.max_code);
      build_tree(s, s.bl_desc);
      for (max_blindex = BL_CODES - 1; max_blindex >= 3; max_blindex--) {
        if (s.bl_tree[bl_order[max_blindex] * 2 + 1] !== 0) {
          break;
        }
      }
      s.opt_len += 3 * (max_blindex + 1) + 5 + 5 + 4;
      return max_blindex;
    };
    var send_all_trees = (s, lcodes, dcodes, blcodes) => {
      let rank;
      send_bits(s, lcodes - 257, 5);
      send_bits(s, dcodes - 1, 5);
      send_bits(s, blcodes - 4, 4);
      for (rank = 0; rank < blcodes; rank++) {
        send_bits(s, s.bl_tree[bl_order[rank] * 2 + 1], 3);
      }
      send_tree(s, s.dyn_ltree, lcodes - 1);
      send_tree(s, s.dyn_dtree, dcodes - 1);
    };
    var detect_data_type = (s) => {
      let block_mask = 4093624447;
      let n;
      for (n = 0; n <= 31; n++, block_mask >>>= 1) {
        if (block_mask & 1 && s.dyn_ltree[n * 2] !== 0) {
          return Z_BINARY;
        }
      }
      if (s.dyn_ltree[9 * 2] !== 0 || s.dyn_ltree[10 * 2] !== 0 || s.dyn_ltree[13 * 2] !== 0) {
        return Z_TEXT;
      }
      for (n = 32; n < LITERALS; n++) {
        if (s.dyn_ltree[n * 2] !== 0) {
          return Z_TEXT;
        }
      }
      return Z_BINARY;
    };
    var static_init_done = false;
    var _tr_init = (s) => {
      if (!static_init_done) {
        tr_static_init();
        static_init_done = true;
      }
      s.l_desc = new TreeDesc(s.dyn_ltree, static_l_desc);
      s.d_desc = new TreeDesc(s.dyn_dtree, static_d_desc);
      s.bl_desc = new TreeDesc(s.bl_tree, static_bl_desc);
      s.bi_buf = 0;
      s.bi_valid = 0;
      init_block(s);
    };
    var _tr_stored_block = (s, buf, stored_len, last) => {
      send_bits(s, (STORED_BLOCK << 1) + (last ? 1 : 0), 3);
      bi_windup(s);
      put_short(s, stored_len);
      put_short(s, ~stored_len);
      if (stored_len) {
        s.pending_buf.set(s.window.subarray(buf, buf + stored_len), s.pending);
      }
      s.pending += stored_len;
    };
    var _tr_align = (s) => {
      send_bits(s, STATIC_TREES << 1, 3);
      send_code(s, END_BLOCK, static_ltree);
      bi_flush(s);
    };
    var _tr_flush_block = (s, buf, stored_len, last) => {
      let opt_lenb, static_lenb;
      let max_blindex = 0;
      if (s.level > 0) {
        if (s.strm.data_type === Z_UNKNOWN) {
          s.strm.data_type = detect_data_type(s);
        }
        build_tree(s, s.l_desc);
        build_tree(s, s.d_desc);
        max_blindex = build_bl_tree(s);
        opt_lenb = s.opt_len + 3 + 7 >>> 3;
        static_lenb = s.static_len + 3 + 7 >>> 3;
        if (static_lenb <= opt_lenb) {
          opt_lenb = static_lenb;
        }
      } else {
        opt_lenb = static_lenb = stored_len + 5;
      }
      if (stored_len + 4 <= opt_lenb && buf !== -1) {
        _tr_stored_block(s, buf, stored_len, last);
      } else if (s.strategy === Z_FIXED || static_lenb === opt_lenb) {
        send_bits(s, (STATIC_TREES << 1) + (last ? 1 : 0), 3);
        compress_block(s, static_ltree, static_dtree);
      } else {
        send_bits(s, (DYN_TREES << 1) + (last ? 1 : 0), 3);
        send_all_trees(s, s.l_desc.max_code + 1, s.d_desc.max_code + 1, max_blindex + 1);
        compress_block(s, s.dyn_ltree, s.dyn_dtree);
      }
      init_block(s);
      if (last) {
        bi_windup(s);
      }
    };
    var _tr_tally = (s, dist, lc) => {
      s.pending_buf[s.sym_buf + s.sym_next++] = dist;
      s.pending_buf[s.sym_buf + s.sym_next++] = dist >> 8;
      s.pending_buf[s.sym_buf + s.sym_next++] = lc;
      if (dist === 0) {
        s.dyn_ltree[lc * 2]++;
      } else {
        s.matches++;
        dist--;
        s.dyn_ltree[(_length_code[lc] + LITERALS + 1) * 2]++;
        s.dyn_dtree[d_code(dist) * 2]++;
      }
      return s.sym_next === s.sym_end;
    };
    module2.exports._tr_init = _tr_init;
    module2.exports._tr_stored_block = _tr_stored_block;
    module2.exports._tr_flush_block = _tr_flush_block;
    module2.exports._tr_tally = _tr_tally;
    module2.exports._tr_align = _tr_align;
  }
});

// node_modules/@etothepii/satisfactory-file-parser/node_modules/pako/lib/zlib/adler32.js
var require_adler32 = __commonJS({
  "node_modules/@etothepii/satisfactory-file-parser/node_modules/pako/lib/zlib/adler32.js"(exports2, module2) {
    "use strict";
    var adler32 = (adler, buf, len, pos2) => {
      let s1 = adler & 65535 | 0, s2 = adler >>> 16 & 65535 | 0, n = 0;
      while (len !== 0) {
        n = len > 2e3 ? 2e3 : len;
        len -= n;
        do {
          s1 = s1 + buf[pos2++] | 0;
          s2 = s2 + s1 | 0;
        } while (--n);
        s1 %= 65521;
        s2 %= 65521;
      }
      return s1 | s2 << 16 | 0;
    };
    module2.exports = adler32;
  }
});

// node_modules/@etothepii/satisfactory-file-parser/node_modules/pako/lib/zlib/crc32.js
var require_crc32 = __commonJS({
  "node_modules/@etothepii/satisfactory-file-parser/node_modules/pako/lib/zlib/crc32.js"(exports2, module2) {
    "use strict";
    var makeTable = () => {
      let c, table = [];
      for (var n = 0; n < 256; n++) {
        c = n;
        for (var k = 0; k < 8; k++) {
          c = c & 1 ? 3988292384 ^ c >>> 1 : c >>> 1;
        }
        table[n] = c;
      }
      return table;
    };
    var crcTable = new Uint32Array(makeTable());
    var crc32 = (crc, buf, len, pos2) => {
      const t = crcTable;
      const end = pos2 + len;
      crc ^= -1;
      for (let i = pos2; i < end; i++) {
        crc = crc >>> 8 ^ t[(crc ^ buf[i]) & 255];
      }
      return crc ^ -1;
    };
    module2.exports = crc32;
  }
});

// node_modules/@etothepii/satisfactory-file-parser/node_modules/pako/lib/zlib/messages.js
var require_messages = __commonJS({
  "node_modules/@etothepii/satisfactory-file-parser/node_modules/pako/lib/zlib/messages.js"(exports2, module2) {
    "use strict";
    module2.exports = {
      2: "need dictionary",
      /* Z_NEED_DICT       2  */
      1: "stream end",
      /* Z_STREAM_END      1  */
      0: "",
      /* Z_OK              0  */
      "-1": "file error",
      /* Z_ERRNO         (-1) */
      "-2": "stream error",
      /* Z_STREAM_ERROR  (-2) */
      "-3": "data error",
      /* Z_DATA_ERROR    (-3) */
      "-4": "insufficient memory",
      /* Z_MEM_ERROR     (-4) */
      "-5": "buffer error",
      /* Z_BUF_ERROR     (-5) */
      "-6": "incompatible version"
      /* Z_VERSION_ERROR (-6) */
    };
  }
});

// node_modules/@etothepii/satisfactory-file-parser/node_modules/pako/lib/zlib/constants.js
var require_constants = __commonJS({
  "node_modules/@etothepii/satisfactory-file-parser/node_modules/pako/lib/zlib/constants.js"(exports2, module2) {
    "use strict";
    module2.exports = {
      /* Allowed flush values; see deflate() and inflate() below for details */
      Z_NO_FLUSH: 0,
      Z_PARTIAL_FLUSH: 1,
      Z_SYNC_FLUSH: 2,
      Z_FULL_FLUSH: 3,
      Z_FINISH: 4,
      Z_BLOCK: 5,
      Z_TREES: 6,
      /* Return codes for the compression/decompression functions. Negative values
      * are errors, positive values are used for special but normal events.
      */
      Z_OK: 0,
      Z_STREAM_END: 1,
      Z_NEED_DICT: 2,
      Z_ERRNO: -1,
      Z_STREAM_ERROR: -2,
      Z_DATA_ERROR: -3,
      Z_MEM_ERROR: -4,
      Z_BUF_ERROR: -5,
      //Z_VERSION_ERROR: -6,
      /* compression levels */
      Z_NO_COMPRESSION: 0,
      Z_BEST_SPEED: 1,
      Z_BEST_COMPRESSION: 9,
      Z_DEFAULT_COMPRESSION: -1,
      Z_FILTERED: 1,
      Z_HUFFMAN_ONLY: 2,
      Z_RLE: 3,
      Z_FIXED: 4,
      Z_DEFAULT_STRATEGY: 0,
      /* Possible values of the data_type field (though see inflate()) */
      Z_BINARY: 0,
      Z_TEXT: 1,
      //Z_ASCII:                1, // = Z_TEXT (deprecated)
      Z_UNKNOWN: 2,
      /* The deflate compression method */
      Z_DEFLATED: 8
      //Z_NULL:                 null // Use -1 or null inline, depending on var type
    };
  }
});

// node_modules/@etothepii/satisfactory-file-parser/node_modules/pako/lib/zlib/deflate.js
var require_deflate = __commonJS({
  "node_modules/@etothepii/satisfactory-file-parser/node_modules/pako/lib/zlib/deflate.js"(exports2, module2) {
    "use strict";
    var { _tr_init, _tr_stored_block, _tr_flush_block, _tr_tally, _tr_align } = require_trees();
    var adler32 = require_adler32();
    var crc32 = require_crc32();
    var msg = require_messages();
    var {
      Z_NO_FLUSH,
      Z_PARTIAL_FLUSH,
      Z_FULL_FLUSH,
      Z_FINISH,
      Z_BLOCK,
      Z_OK,
      Z_STREAM_END,
      Z_STREAM_ERROR,
      Z_DATA_ERROR,
      Z_BUF_ERROR,
      Z_DEFAULT_COMPRESSION,
      Z_FILTERED,
      Z_HUFFMAN_ONLY,
      Z_RLE,
      Z_FIXED,
      Z_DEFAULT_STRATEGY,
      Z_UNKNOWN,
      Z_DEFLATED
    } = require_constants();
    var MAX_MEM_LEVEL = 9;
    var MAX_WBITS = 15;
    var DEF_MEM_LEVEL = 8;
    var LENGTH_CODES = 29;
    var LITERALS = 256;
    var L_CODES = LITERALS + 1 + LENGTH_CODES;
    var D_CODES = 30;
    var BL_CODES = 19;
    var HEAP_SIZE = 2 * L_CODES + 1;
    var MAX_BITS = 15;
    var MIN_MATCH = 3;
    var MAX_MATCH = 258;
    var MIN_LOOKAHEAD = MAX_MATCH + MIN_MATCH + 1;
    var PRESET_DICT = 32;
    var INIT_STATE = 42;
    var GZIP_STATE = 57;
    var EXTRA_STATE = 69;
    var NAME_STATE = 73;
    var COMMENT_STATE = 91;
    var HCRC_STATE = 103;
    var BUSY_STATE = 113;
    var FINISH_STATE = 666;
    var BS_NEED_MORE = 1;
    var BS_BLOCK_DONE = 2;
    var BS_FINISH_STARTED = 3;
    var BS_FINISH_DONE = 4;
    var OS_CODE = 3;
    var err = (strm, errorCode) => {
      strm.msg = msg[errorCode];
      return errorCode;
    };
    var rank = (f) => {
      return f * 2 - (f > 4 ? 9 : 0);
    };
    var zero = (buf) => {
      let len = buf.length;
      while (--len >= 0) {
        buf[len] = 0;
      }
    };
    var slide_hash = (s) => {
      let n, m;
      let p;
      let wsize = s.w_size;
      n = s.hash_size;
      p = n;
      do {
        m = s.head[--p];
        s.head[p] = m >= wsize ? m - wsize : 0;
      } while (--n);
      n = wsize;
      p = n;
      do {
        m = s.prev[--p];
        s.prev[p] = m >= wsize ? m - wsize : 0;
      } while (--n);
    };
    var HASH = (s, prev, data) => (prev << s.hash_shift ^ data) & s.hash_mask;
    var INSERT_STRING = (s, str) => {
      let h;
      if (s.legacy_hash) {
        h = s.ins_h = HASH(s, s.ins_h, s.window[str + MIN_MATCH - 1]);
      } else {
        const w = s.window;
        const value = w[str] | w[str + 1] << 8 | w[str + 2] << 16 | w[str + 3] << 24;
        h = s.ins_h = Math.imul(value, 66521) + 66521 >>> 16 & s.hash_mask;
      }
      const hash_head = s.prev[str & s.w_mask] = s.head[h];
      s.head[h] = str;
      return hash_head;
    };
    var flush_pending = (strm) => {
      const s = strm.state;
      let len = s.pending;
      if (len > strm.avail_out) {
        len = strm.avail_out;
      }
      if (len === 0) {
        return;
      }
      strm.output.set(s.pending_buf.subarray(s.pending_out, s.pending_out + len), strm.next_out);
      strm.next_out += len;
      s.pending_out += len;
      strm.total_out += len;
      strm.avail_out -= len;
      s.pending -= len;
      if (s.pending === 0) {
        s.pending_out = 0;
      }
    };
    var flush_block_only = (s, last) => {
      _tr_flush_block(s, s.block_start >= 0 ? s.block_start : -1, s.strstart - s.block_start, last);
      s.block_start = s.strstart;
      flush_pending(s.strm);
    };
    var put_byte = (s, b) => {
      s.pending_buf[s.pending++] = b;
    };
    var putShortMSB = (s, b) => {
      s.pending_buf[s.pending++] = b >>> 8 & 255;
      s.pending_buf[s.pending++] = b & 255;
    };
    var read_buf = (strm, buf, start, size) => {
      let len = strm.avail_in;
      if (len > size) {
        len = size;
      }
      if (len === 0) {
        return 0;
      }
      strm.avail_in -= len;
      buf.set(strm.input.subarray(strm.next_in, strm.next_in + len), start);
      if (strm.state.wrap === 1) {
        strm.adler = adler32(strm.adler, buf, len, start);
      } else if (strm.state.wrap === 2) {
        strm.adler = crc32(strm.adler, buf, len, start);
      }
      strm.next_in += len;
      strm.total_in += len;
      return len;
    };
    var longest_match = (s, cur_match) => {
      let chain_length = s.max_chain_length;
      let scan = s.strstart;
      let match;
      let len;
      let best_len = s.prev_length;
      let nice_match = s.nice_match;
      const limit = s.strstart > s.w_size - MIN_LOOKAHEAD ? s.strstart - (s.w_size - MIN_LOOKAHEAD) : 0;
      const _win = s.window;
      const wmask = s.w_mask;
      const prev = s.prev;
      const strend = s.strstart + MAX_MATCH;
      let scan_end1 = _win[scan + best_len - 1];
      let scan_end = _win[scan + best_len];
      if (s.prev_length >= s.good_match) {
        chain_length >>= 2;
      }
      if (nice_match > s.lookahead) {
        nice_match = s.lookahead;
      }
      do {
        match = cur_match;
        if (_win[match + best_len] !== scan_end || _win[match + best_len - 1] !== scan_end1 || _win[match] !== _win[scan] || _win[++match] !== _win[scan + 1]) {
          continue;
        }
        scan += 2;
        match++;
        do {
        } while (_win[++scan] === _win[++match] && _win[++scan] === _win[++match] && _win[++scan] === _win[++match] && _win[++scan] === _win[++match] && _win[++scan] === _win[++match] && _win[++scan] === _win[++match] && _win[++scan] === _win[++match] && _win[++scan] === _win[++match] && scan < strend);
        len = MAX_MATCH - (strend - scan);
        scan = strend - MAX_MATCH;
        if (len > best_len) {
          s.match_start = cur_match;
          best_len = len;
          if (len >= nice_match) {
            break;
          }
          scan_end1 = _win[scan + best_len - 1];
          scan_end = _win[scan + best_len];
        }
      } while ((cur_match = prev[cur_match & wmask]) > limit && --chain_length !== 0);
      if (best_len <= s.lookahead) {
        return best_len;
      }
      return s.lookahead;
    };
    var fill_window = (s) => {
      const _w_size = s.w_size;
      let n, more, str;
      do {
        more = s.window_size - s.lookahead - s.strstart;
        if (s.strstart >= _w_size + (_w_size - MIN_LOOKAHEAD)) {
          s.window.set(s.window.subarray(_w_size, _w_size + _w_size - more), 0);
          s.match_start -= _w_size;
          s.strstart -= _w_size;
          s.block_start -= _w_size;
          if (s.insert > s.strstart) {
            s.insert = s.strstart;
          }
          slide_hash(s);
          more += _w_size;
        }
        if (s.strm.avail_in === 0) {
          break;
        }
        n = read_buf(s.strm, s.window, s.strstart + s.lookahead, more);
        s.lookahead += n;
        if (!s.legacy_hash) {
          if (s.lookahead + s.insert > MIN_MATCH) {
            str = s.strstart - s.insert;
            while (s.insert) {
              INSERT_STRING(s, str);
              str++;
              s.insert--;
              if (s.lookahead + s.insert <= MIN_MATCH) {
                break;
              }
            }
          }
        } else if (s.lookahead + s.insert >= MIN_MATCH) {
          str = s.strstart - s.insert;
          s.ins_h = s.window[str];
          s.ins_h = HASH(s, s.ins_h, s.window[str + 1]);
          while (s.insert) {
            INSERT_STRING(s, str);
            str++;
            s.insert--;
            if (s.lookahead + s.insert < MIN_MATCH) {
              break;
            }
          }
        }
      } while (s.lookahead < MIN_LOOKAHEAD && s.strm.avail_in !== 0);
    };
    var deflate_stored = (s, flush) => {
      let min_block = s.pending_buf_size - 5 > s.w_size ? s.w_size : s.pending_buf_size - 5;
      let len, left, have, last = 0;
      let used = s.strm.avail_in;
      do {
        len = 65535;
        have = s.bi_valid + 42 >> 3;
        if (s.strm.avail_out < have) {
          break;
        }
        have = s.strm.avail_out - have;
        left = s.strstart - s.block_start;
        if (len > left + s.strm.avail_in) {
          len = left + s.strm.avail_in;
        }
        if (len > have) {
          len = have;
        }
        if (len < min_block && (len === 0 && flush !== Z_FINISH || flush === Z_NO_FLUSH || len !== left + s.strm.avail_in)) {
          break;
        }
        last = flush === Z_FINISH && len === left + s.strm.avail_in ? 1 : 0;
        _tr_stored_block(s, 0, 0, last);
        s.pending_buf[s.pending - 4] = len;
        s.pending_buf[s.pending - 3] = len >> 8;
        s.pending_buf[s.pending - 2] = ~len;
        s.pending_buf[s.pending - 1] = ~len >> 8;
        flush_pending(s.strm);
        if (left) {
          if (left > len) {
            left = len;
          }
          s.strm.output.set(s.window.subarray(s.block_start, s.block_start + left), s.strm.next_out);
          s.strm.next_out += left;
          s.strm.avail_out -= left;
          s.strm.total_out += left;
          s.block_start += left;
          len -= left;
        }
        if (len) {
          read_buf(s.strm, s.strm.output, s.strm.next_out, len);
          s.strm.next_out += len;
          s.strm.avail_out -= len;
          s.strm.total_out += len;
        }
      } while (last === 0);
      used -= s.strm.avail_in;
      if (used) {
        if (used >= s.w_size) {
          s.matches = 2;
          s.window.set(s.strm.input.subarray(s.strm.next_in - s.w_size, s.strm.next_in), 0);
          s.strstart = s.w_size;
          s.insert = s.strstart;
        } else {
          if (s.window_size - s.strstart <= used) {
            s.strstart -= s.w_size;
            s.window.set(s.window.subarray(s.w_size, s.w_size + s.strstart), 0);
            if (s.matches < 2) {
              s.matches++;
            }
            if (s.insert > s.strstart) {
              s.insert = s.strstart;
            }
          }
          s.window.set(s.strm.input.subarray(s.strm.next_in - used, s.strm.next_in), s.strstart);
          s.strstart += used;
          s.insert += used > s.w_size - s.insert ? s.w_size - s.insert : used;
        }
        s.block_start = s.strstart;
      }
      if (s.high_water < s.strstart) {
        s.high_water = s.strstart;
      }
      if (last) {
        return BS_FINISH_DONE;
      }
      if (flush !== Z_NO_FLUSH && flush !== Z_FINISH && s.strm.avail_in === 0 && s.strstart === s.block_start) {
        return BS_BLOCK_DONE;
      }
      have = s.window_size - s.strstart;
      if (s.strm.avail_in > have && s.block_start >= s.w_size) {
        s.block_start -= s.w_size;
        s.strstart -= s.w_size;
        s.window.set(s.window.subarray(s.w_size, s.w_size + s.strstart), 0);
        if (s.matches < 2) {
          s.matches++;
        }
        have += s.w_size;
        if (s.insert > s.strstart) {
          s.insert = s.strstart;
        }
      }
      if (have > s.strm.avail_in) {
        have = s.strm.avail_in;
      }
      if (have) {
        read_buf(s.strm, s.window, s.strstart, have);
        s.strstart += have;
        s.insert += have > s.w_size - s.insert ? s.w_size - s.insert : have;
      }
      if (s.high_water < s.strstart) {
        s.high_water = s.strstart;
      }
      have = s.bi_valid + 42 >> 3;
      have = s.pending_buf_size - have > 65535 ? 65535 : s.pending_buf_size - have;
      min_block = have > s.w_size ? s.w_size : have;
      left = s.strstart - s.block_start;
      if (left >= min_block || (left || flush === Z_FINISH) && flush !== Z_NO_FLUSH && s.strm.avail_in === 0 && left <= have) {
        len = left > have ? have : left;
        last = flush === Z_FINISH && s.strm.avail_in === 0 && len === left ? 1 : 0;
        _tr_stored_block(s, s.block_start, len, last);
        s.block_start += len;
        flush_pending(s.strm);
      }
      return last ? BS_FINISH_STARTED : BS_NEED_MORE;
    };
    var deflate_fast = (s, flush) => {
      let hash_head;
      let bflush;
      for (; ; ) {
        if (s.lookahead < MIN_LOOKAHEAD) {
          fill_window(s);
          if (s.lookahead < MIN_LOOKAHEAD && flush === Z_NO_FLUSH) {
            return BS_NEED_MORE;
          }
          if (s.lookahead === 0) {
            break;
          }
        }
        hash_head = 0;
        if (s.lookahead >= MIN_MATCH) {
          hash_head = INSERT_STRING(s, s.strstart);
        }
        if (hash_head !== 0 && s.strstart - hash_head <= s.w_size - MIN_LOOKAHEAD) {
          s.match_length = longest_match(s, hash_head);
        }
        if (s.match_length >= MIN_MATCH) {
          bflush = _tr_tally(s, s.strstart - s.match_start, s.match_length - MIN_MATCH);
          s.lookahead -= s.match_length;
          if (s.match_length <= s.max_lazy_match && s.lookahead >= MIN_MATCH) {
            s.match_length--;
            do {
              s.strstart++;
              hash_head = INSERT_STRING(s, s.strstart);
            } while (--s.match_length !== 0);
            s.strstart++;
          } else {
            s.strstart += s.match_length;
            s.match_length = 0;
            if (s.legacy_hash) {
              s.ins_h = s.window[s.strstart];
              s.ins_h = HASH(s, s.ins_h, s.window[s.strstart + 1]);
            }
          }
        } else {
          bflush = _tr_tally(s, 0, s.window[s.strstart]);
          s.lookahead--;
          s.strstart++;
        }
        if (bflush) {
          flush_block_only(s, false);
          if (s.strm.avail_out === 0) {
            return BS_NEED_MORE;
          }
        }
      }
      s.insert = s.strstart < MIN_MATCH - 1 ? s.strstart : MIN_MATCH - 1;
      if (flush === Z_FINISH) {
        flush_block_only(s, true);
        if (s.strm.avail_out === 0) {
          return BS_FINISH_STARTED;
        }
        return BS_FINISH_DONE;
      }
      if (s.sym_next) {
        flush_block_only(s, false);
        if (s.strm.avail_out === 0) {
          return BS_NEED_MORE;
        }
      }
      return BS_BLOCK_DONE;
    };
    var deflate_slow = (s, flush) => {
      let hash_head;
      let bflush;
      let max_insert;
      for (; ; ) {
        if (s.lookahead < MIN_LOOKAHEAD) {
          fill_window(s);
          if (s.lookahead < MIN_LOOKAHEAD && flush === Z_NO_FLUSH) {
            return BS_NEED_MORE;
          }
          if (s.lookahead === 0) {
            break;
          }
        }
        hash_head = 0;
        if (s.lookahead >= MIN_MATCH) {
          hash_head = INSERT_STRING(s, s.strstart);
        }
        s.prev_length = s.match_length;
        s.prev_match = s.match_start;
        s.match_length = MIN_MATCH - 1;
        if (hash_head !== 0 && s.prev_length < s.max_lazy_match && s.strstart - hash_head <= s.w_size - MIN_LOOKAHEAD) {
          s.match_length = longest_match(s, hash_head);
          if (s.match_length <= 5 && (s.strategy === Z_FILTERED || s.match_length === MIN_MATCH && s.strstart - s.match_start > 4096)) {
            s.match_length = MIN_MATCH - 1;
          }
        }
        if (s.prev_length >= MIN_MATCH && s.match_length <= s.prev_length) {
          max_insert = s.strstart + s.lookahead - MIN_MATCH;
          bflush = _tr_tally(s, s.strstart - 1 - s.prev_match, s.prev_length - MIN_MATCH);
          s.lookahead -= s.prev_length - 1;
          s.prev_length -= 2;
          do {
            if (++s.strstart <= max_insert) {
              hash_head = INSERT_STRING(s, s.strstart);
            }
          } while (--s.prev_length !== 0);
          s.match_available = 0;
          s.match_length = MIN_MATCH - 1;
          s.strstart++;
          if (bflush) {
            flush_block_only(s, false);
            if (s.strm.avail_out === 0) {
              return BS_NEED_MORE;
            }
          }
        } else if (s.match_available) {
          bflush = _tr_tally(s, 0, s.window[s.strstart - 1]);
          if (bflush) {
            flush_block_only(s, false);
          }
          s.strstart++;
          s.lookahead--;
          if (s.strm.avail_out === 0) {
            return BS_NEED_MORE;
          }
        } else {
          s.match_available = 1;
          s.strstart++;
          s.lookahead--;
        }
      }
      if (s.match_available) {
        bflush = _tr_tally(s, 0, s.window[s.strstart - 1]);
        s.match_available = 0;
      }
      s.insert = s.strstart < MIN_MATCH - 1 ? s.strstart : MIN_MATCH - 1;
      if (flush === Z_FINISH) {
        flush_block_only(s, true);
        if (s.strm.avail_out === 0) {
          return BS_FINISH_STARTED;
        }
        return BS_FINISH_DONE;
      }
      if (s.sym_next) {
        flush_block_only(s, false);
        if (s.strm.avail_out === 0) {
          return BS_NEED_MORE;
        }
      }
      return BS_BLOCK_DONE;
    };
    var deflate_rle = (s, flush) => {
      let bflush;
      let prev;
      let scan, strend;
      const _win = s.window;
      for (; ; ) {
        if (s.lookahead <= MAX_MATCH) {
          fill_window(s);
          if (s.lookahead <= MAX_MATCH && flush === Z_NO_FLUSH) {
            return BS_NEED_MORE;
          }
          if (s.lookahead === 0) {
            break;
          }
        }
        s.match_length = 0;
        if (s.lookahead >= MIN_MATCH && s.strstart > 0) {
          scan = s.strstart - 1;
          prev = _win[scan];
          if (prev === _win[++scan] && prev === _win[++scan] && prev === _win[++scan]) {
            strend = s.strstart + MAX_MATCH;
            do {
            } while (prev === _win[++scan] && prev === _win[++scan] && prev === _win[++scan] && prev === _win[++scan] && prev === _win[++scan] && prev === _win[++scan] && prev === _win[++scan] && prev === _win[++scan] && scan < strend);
            s.match_length = MAX_MATCH - (strend - scan);
            if (s.match_length > s.lookahead) {
              s.match_length = s.lookahead;
            }
          }
        }
        if (s.match_length >= MIN_MATCH) {
          bflush = _tr_tally(s, 1, s.match_length - MIN_MATCH);
          s.lookahead -= s.match_length;
          s.strstart += s.match_length;
          s.match_length = 0;
        } else {
          bflush = _tr_tally(s, 0, s.window[s.strstart]);
          s.lookahead--;
          s.strstart++;
        }
        if (bflush) {
          flush_block_only(s, false);
          if (s.strm.avail_out === 0) {
            return BS_NEED_MORE;
          }
        }
      }
      s.insert = 0;
      if (flush === Z_FINISH) {
        flush_block_only(s, true);
        if (s.strm.avail_out === 0) {
          return BS_FINISH_STARTED;
        }
        return BS_FINISH_DONE;
      }
      if (s.sym_next) {
        flush_block_only(s, false);
        if (s.strm.avail_out === 0) {
          return BS_NEED_MORE;
        }
      }
      return BS_BLOCK_DONE;
    };
    var deflate_huff = (s, flush) => {
      let bflush;
      for (; ; ) {
        if (s.lookahead === 0) {
          fill_window(s);
          if (s.lookahead === 0) {
            if (flush === Z_NO_FLUSH) {
              return BS_NEED_MORE;
            }
            break;
          }
        }
        s.match_length = 0;
        bflush = _tr_tally(s, 0, s.window[s.strstart]);
        s.lookahead--;
        s.strstart++;
        if (bflush) {
          flush_block_only(s, false);
          if (s.strm.avail_out === 0) {
            return BS_NEED_MORE;
          }
        }
      }
      s.insert = 0;
      if (flush === Z_FINISH) {
        flush_block_only(s, true);
        if (s.strm.avail_out === 0) {
          return BS_FINISH_STARTED;
        }
        return BS_FINISH_DONE;
      }
      if (s.sym_next) {
        flush_block_only(s, false);
        if (s.strm.avail_out === 0) {
          return BS_NEED_MORE;
        }
      }
      return BS_BLOCK_DONE;
    };
    function Config(good_length, max_lazy, nice_length, max_chain, func) {
      this.good_length = good_length;
      this.max_lazy = max_lazy;
      this.nice_length = nice_length;
      this.max_chain = max_chain;
      this.func = func;
    }
    var configuration_table = [
      /*      good lazy nice chain */
      new Config(0, 0, 0, 0, deflate_stored),
      /* 0 store only */
      new Config(4, 4, 8, 4, deflate_fast),
      /* 1 max speed, no lazy matches */
      new Config(4, 5, 16, 8, deflate_fast),
      /* 2 */
      new Config(4, 6, 32, 32, deflate_fast),
      /* 3 */
      new Config(4, 4, 16, 16, deflate_slow),
      /* 4 lazy matches */
      new Config(8, 16, 32, 32, deflate_slow),
      /* 5 */
      new Config(8, 16, 128, 128, deflate_slow),
      /* 6 */
      new Config(8, 32, 128, 256, deflate_slow),
      /* 7 */
      new Config(32, 128, 258, 1024, deflate_slow),
      /* 8 */
      new Config(32, 258, 258, 4096, deflate_slow)
      /* 9 max compression */
    ];
    var lm_init = (s) => {
      s.window_size = 2 * s.w_size;
      zero(s.head);
      s.max_lazy_match = configuration_table[s.level].max_lazy;
      s.good_match = configuration_table[s.level].good_length;
      s.nice_match = configuration_table[s.level].nice_length;
      s.max_chain_length = configuration_table[s.level].max_chain;
      s.strstart = 0;
      s.block_start = 0;
      s.lookahead = 0;
      s.insert = 0;
      s.match_length = s.prev_length = MIN_MATCH - 1;
      s.match_available = 0;
      s.ins_h = 0;
    };
    function DeflateState() {
      this.strm = null;
      this.status = 0;
      this.pending_buf = null;
      this.pending_buf_size = 0;
      this.pending_out = 0;
      this.pending = 0;
      this.wrap = 0;
      this.gzhead = null;
      this.gzindex = 0;
      this.method = Z_DEFLATED;
      this.last_flush = -1;
      this.w_size = 0;
      this.w_bits = 0;
      this.w_mask = 0;
      this.window = null;
      this.window_size = 0;
      this.prev = null;
      this.head = null;
      this.ins_h = 0;
      this.legacy_hash = 0;
      this.hash_size = 0;
      this.hash_bits = 0;
      this.hash_mask = 0;
      this.hash_shift = 0;
      this.block_start = 0;
      this.match_length = 0;
      this.prev_match = 0;
      this.match_available = 0;
      this.strstart = 0;
      this.match_start = 0;
      this.lookahead = 0;
      this.prev_length = 0;
      this.max_chain_length = 0;
      this.max_lazy_match = 0;
      this.level = 0;
      this.strategy = 0;
      this.good_match = 0;
      this.nice_match = 0;
      this.dyn_ltree = new Uint16Array(HEAP_SIZE * 2);
      this.dyn_dtree = new Uint16Array((2 * D_CODES + 1) * 2);
      this.bl_tree = new Uint16Array((2 * BL_CODES + 1) * 2);
      zero(this.dyn_ltree);
      zero(this.dyn_dtree);
      zero(this.bl_tree);
      this.l_desc = null;
      this.d_desc = null;
      this.bl_desc = null;
      this.bl_count = new Uint16Array(MAX_BITS + 1);
      this.heap = new Uint16Array(2 * L_CODES + 1);
      zero(this.heap);
      this.heap_len = 0;
      this.heap_max = 0;
      this.depth = new Uint16Array(2 * L_CODES + 1);
      zero(this.depth);
      this.sym_buf = 0;
      this.lit_bufsize = 0;
      this.sym_next = 0;
      this.sym_end = 0;
      this.opt_len = 0;
      this.static_len = 0;
      this.matches = 0;
      this.insert = 0;
      this.bi_buf = 0;
      this.bi_valid = 0;
    }
    var deflateStateCheck = (strm) => {
      if (!strm) {
        return 1;
      }
      const s = strm.state;
      if (!s || s.strm !== strm || s.status !== INIT_STATE && //#ifdef GZIP
      s.status !== GZIP_STATE && //#endif
      s.status !== EXTRA_STATE && s.status !== NAME_STATE && s.status !== COMMENT_STATE && s.status !== HCRC_STATE && s.status !== BUSY_STATE && s.status !== FINISH_STATE) {
        return 1;
      }
      return 0;
    };
    var deflateResetKeep = (strm) => {
      if (deflateStateCheck(strm)) {
        return err(strm, Z_STREAM_ERROR);
      }
      strm.total_in = strm.total_out = 0;
      strm.data_type = Z_UNKNOWN;
      const s = strm.state;
      s.pending = 0;
      s.pending_out = 0;
      if (s.wrap < 0) {
        s.wrap = -s.wrap;
      }
      s.status = //#ifdef GZIP
      s.wrap === 2 ? GZIP_STATE : (
        //#endif
        s.wrap ? INIT_STATE : BUSY_STATE
      );
      strm.adler = s.wrap === 2 ? 0 : 1;
      s.last_flush = -2;
      _tr_init(s);
      return Z_OK;
    };
    var deflateReset = (strm) => {
      const ret = deflateResetKeep(strm);
      if (ret === Z_OK) {
        lm_init(strm.state);
      }
      return ret;
    };
    var deflateSetHeader = (strm, head) => {
      if (deflateStateCheck(strm) || strm.state.wrap !== 2) {
        return Z_STREAM_ERROR;
      }
      strm.state.gzhead = head;
      return Z_OK;
    };
    var deflateInit2 = (strm, level, method, windowBits, memLevel, strategy, legacyHash) => {
      if (!strm) {
        return Z_STREAM_ERROR;
      }
      let wrap = 1;
      if (level === Z_DEFAULT_COMPRESSION) {
        level = 6;
      }
      if (windowBits < 0) {
        wrap = 0;
        windowBits = -windowBits;
      } else if (windowBits > 15) {
        wrap = 2;
        windowBits -= 16;
      }
      if (memLevel < 1 || memLevel > MAX_MEM_LEVEL || method !== Z_DEFLATED || windowBits < 8 || windowBits > 15 || level < 0 || level > 9 || strategy < 0 || strategy > Z_FIXED || windowBits === 8 && wrap !== 1) {
        return err(strm, Z_STREAM_ERROR);
      }
      if (windowBits === 8) {
        windowBits = 9;
      }
      const s = new DeflateState();
      strm.state = s;
      s.strm = strm;
      s.status = INIT_STATE;
      s.wrap = wrap;
      s.gzhead = null;
      s.w_bits = windowBits;
      s.w_size = 1 << s.w_bits;
      s.w_mask = s.w_size - 1;
      s.legacy_hash = legacyHash ? 1 : 0;
      s.hash_bits = memLevel + 7;
      if (!s.legacy_hash && s.hash_bits < 15) {
        s.hash_bits = 15;
      }
      s.hash_size = 1 << s.hash_bits;
      s.hash_mask = s.hash_size - 1;
      s.hash_shift = ~~((s.hash_bits + MIN_MATCH - 1) / MIN_MATCH);
      s.window = new Uint8Array(s.w_size * 2);
      s.head = new Uint16Array(s.hash_size);
      s.prev = new Uint16Array(s.w_size);
      s.lit_bufsize = 1 << memLevel + 6;
      s.pending_buf_size = s.lit_bufsize * 4;
      s.pending_buf = new Uint8Array(s.pending_buf_size);
      s.sym_buf = s.lit_bufsize;
      s.sym_end = (s.lit_bufsize - 1) * 3;
      s.level = level;
      s.strategy = strategy;
      s.method = method;
      return deflateReset(strm);
    };
    var deflateInit = (strm, level) => {
      return deflateInit2(strm, level, Z_DEFLATED, MAX_WBITS, DEF_MEM_LEVEL, Z_DEFAULT_STRATEGY);
    };
    var deflate = (strm, flush) => {
      if (deflateStateCheck(strm) || flush > Z_BLOCK || flush < 0) {
        return strm ? err(strm, Z_STREAM_ERROR) : Z_STREAM_ERROR;
      }
      const s = strm.state;
      if (!strm.output || strm.avail_in !== 0 && !strm.input || s.status === FINISH_STATE && flush !== Z_FINISH) {
        return err(strm, strm.avail_out === 0 ? Z_BUF_ERROR : Z_STREAM_ERROR);
      }
      const old_flush = s.last_flush;
      s.last_flush = flush;
      if (s.pending !== 0) {
        flush_pending(strm);
        if (strm.avail_out === 0) {
          s.last_flush = -1;
          return Z_OK;
        }
      } else if (strm.avail_in === 0 && rank(flush) <= rank(old_flush) && flush !== Z_FINISH) {
        return err(strm, Z_BUF_ERROR);
      }
      if (s.status === FINISH_STATE && strm.avail_in !== 0) {
        return err(strm, Z_BUF_ERROR);
      }
      if (s.status === INIT_STATE && s.wrap === 0) {
        s.status = BUSY_STATE;
      }
      if (s.status === INIT_STATE) {
        let header = Z_DEFLATED + (s.w_bits - 8 << 4) << 8;
        let level_flags = -1;
        if (s.strategy >= Z_HUFFMAN_ONLY || s.level < 2) {
          level_flags = 0;
        } else if (s.level < 6) {
          level_flags = 1;
        } else if (s.level === 6) {
          level_flags = 2;
        } else {
          level_flags = 3;
        }
        header |= level_flags << 6;
        if (s.strstart !== 0) {
          header |= PRESET_DICT;
        }
        header += 31 - header % 31;
        putShortMSB(s, header);
        if (s.strstart !== 0) {
          putShortMSB(s, strm.adler >>> 16);
          putShortMSB(s, strm.adler & 65535);
        }
        strm.adler = 1;
        s.status = BUSY_STATE;
        flush_pending(strm);
        if (s.pending !== 0) {
          s.last_flush = -1;
          return Z_OK;
        }
      }
      if (s.status === GZIP_STATE) {
        strm.adler = 0;
        put_byte(s, 31);
        put_byte(s, 139);
        put_byte(s, 8);
        if (!s.gzhead) {
          put_byte(s, 0);
          put_byte(s, 0);
          put_byte(s, 0);
          put_byte(s, 0);
          put_byte(s, 0);
          put_byte(s, s.level === 9 ? 2 : s.strategy >= Z_HUFFMAN_ONLY || s.level < 2 ? 4 : 0);
          put_byte(s, OS_CODE);
          s.status = BUSY_STATE;
          flush_pending(strm);
          if (s.pending !== 0) {
            s.last_flush = -1;
            return Z_OK;
          }
        } else {
          put_byte(
            s,
            (s.gzhead.text ? 1 : 0) + (s.gzhead.hcrc ? 2 : 0) + (!s.gzhead.extra ? 0 : 4) + (!s.gzhead.name ? 0 : 8) + (!s.gzhead.comment ? 0 : 16)
          );
          put_byte(s, s.gzhead.time & 255);
          put_byte(s, s.gzhead.time >> 8 & 255);
          put_byte(s, s.gzhead.time >> 16 & 255);
          put_byte(s, s.gzhead.time >> 24 & 255);
          put_byte(s, s.level === 9 ? 2 : s.strategy >= Z_HUFFMAN_ONLY || s.level < 2 ? 4 : 0);
          put_byte(s, s.gzhead.os & 255);
          if (s.gzhead.extra && s.gzhead.extra.length) {
            put_byte(s, s.gzhead.extra.length & 255);
            put_byte(s, s.gzhead.extra.length >> 8 & 255);
          }
          if (s.gzhead.hcrc) {
            strm.adler = crc32(strm.adler, s.pending_buf, s.pending, 0);
          }
          s.gzindex = 0;
          s.status = EXTRA_STATE;
        }
      }
      if (s.status === EXTRA_STATE) {
        if (s.gzhead.extra) {
          let beg = s.pending;
          let left = (s.gzhead.extra.length & 65535) - s.gzindex;
          while (s.pending + left > s.pending_buf_size) {
            let copy = s.pending_buf_size - s.pending;
            s.pending_buf.set(s.gzhead.extra.subarray(s.gzindex, s.gzindex + copy), s.pending);
            s.pending = s.pending_buf_size;
            if (s.gzhead.hcrc && s.pending > beg) {
              strm.adler = crc32(strm.adler, s.pending_buf, s.pending - beg, beg);
            }
            s.gzindex += copy;
            flush_pending(strm);
            if (s.pending !== 0) {
              s.last_flush = -1;
              return Z_OK;
            }
            beg = 0;
            left -= copy;
          }
          let gzhead_extra = new Uint8Array(s.gzhead.extra);
          s.pending_buf.set(gzhead_extra.subarray(s.gzindex, s.gzindex + left), s.pending);
          s.pending += left;
          if (s.gzhead.hcrc && s.pending > beg) {
            strm.adler = crc32(strm.adler, s.pending_buf, s.pending - beg, beg);
          }
          s.gzindex = 0;
        }
        s.status = NAME_STATE;
      }
      if (s.status === NAME_STATE) {
        if (s.gzhead.name) {
          let beg = s.pending;
          let val;
          do {
            if (s.pending === s.pending_buf_size) {
              if (s.gzhead.hcrc && s.pending > beg) {
                strm.adler = crc32(strm.adler, s.pending_buf, s.pending - beg, beg);
              }
              flush_pending(strm);
              if (s.pending !== 0) {
                s.last_flush = -1;
                return Z_OK;
              }
              beg = 0;
            }
            if (s.gzindex < s.gzhead.name.length) {
              val = s.gzhead.name.charCodeAt(s.gzindex++) & 255;
            } else {
              val = 0;
            }
            put_byte(s, val);
          } while (val !== 0);
          if (s.gzhead.hcrc && s.pending > beg) {
            strm.adler = crc32(strm.adler, s.pending_buf, s.pending - beg, beg);
          }
          s.gzindex = 0;
        }
        s.status = COMMENT_STATE;
      }
      if (s.status === COMMENT_STATE) {
        if (s.gzhead.comment) {
          let beg = s.pending;
          let val;
          do {
            if (s.pending === s.pending_buf_size) {
              if (s.gzhead.hcrc && s.pending > beg) {
                strm.adler = crc32(strm.adler, s.pending_buf, s.pending - beg, beg);
              }
              flush_pending(strm);
              if (s.pending !== 0) {
                s.last_flush = -1;
                return Z_OK;
              }
              beg = 0;
            }
            if (s.gzindex < s.gzhead.comment.length) {
              val = s.gzhead.comment.charCodeAt(s.gzindex++) & 255;
            } else {
              val = 0;
            }
            put_byte(s, val);
          } while (val !== 0);
          if (s.gzhead.hcrc && s.pending > beg) {
            strm.adler = crc32(strm.adler, s.pending_buf, s.pending - beg, beg);
          }
        }
        s.status = HCRC_STATE;
      }
      if (s.status === HCRC_STATE) {
        if (s.gzhead.hcrc) {
          if (s.pending + 2 > s.pending_buf_size) {
            flush_pending(strm);
            if (s.pending !== 0) {
              s.last_flush = -1;
              return Z_OK;
            }
          }
          put_byte(s, strm.adler & 255);
          put_byte(s, strm.adler >> 8 & 255);
          strm.adler = 0;
        }
        s.status = BUSY_STATE;
        flush_pending(strm);
        if (s.pending !== 0) {
          s.last_flush = -1;
          return Z_OK;
        }
      }
      if (strm.avail_in !== 0 || s.lookahead !== 0 || flush !== Z_NO_FLUSH && s.status !== FINISH_STATE) {
        let bstate = s.level === 0 ? deflate_stored(s, flush) : s.strategy === Z_HUFFMAN_ONLY ? deflate_huff(s, flush) : s.strategy === Z_RLE ? deflate_rle(s, flush) : configuration_table[s.level].func(s, flush);
        if (bstate === BS_FINISH_STARTED || bstate === BS_FINISH_DONE) {
          s.status = FINISH_STATE;
        }
        if (bstate === BS_NEED_MORE || bstate === BS_FINISH_STARTED) {
          if (strm.avail_out === 0) {
            s.last_flush = -1;
          }
          return Z_OK;
        }
        if (bstate === BS_BLOCK_DONE) {
          if (flush === Z_PARTIAL_FLUSH) {
            _tr_align(s);
          } else if (flush !== Z_BLOCK) {
            _tr_stored_block(s, 0, 0, false);
            if (flush === Z_FULL_FLUSH) {
              zero(s.head);
              if (s.lookahead === 0) {
                s.strstart = 0;
                s.block_start = 0;
                s.insert = 0;
              }
            }
          }
          flush_pending(strm);
          if (strm.avail_out === 0) {
            s.last_flush = -1;
            return Z_OK;
          }
        }
      }
      if (flush !== Z_FINISH) {
        return Z_OK;
      }
      if (s.wrap <= 0) {
        return Z_STREAM_END;
      }
      if (s.wrap === 2) {
        put_byte(s, strm.adler & 255);
        put_byte(s, strm.adler >> 8 & 255);
        put_byte(s, strm.adler >> 16 & 255);
        put_byte(s, strm.adler >> 24 & 255);
        put_byte(s, strm.total_in & 255);
        put_byte(s, strm.total_in >> 8 & 255);
        put_byte(s, strm.total_in >> 16 & 255);
        put_byte(s, strm.total_in >> 24 & 255);
      } else {
        putShortMSB(s, strm.adler >>> 16);
        putShortMSB(s, strm.adler & 65535);
      }
      flush_pending(strm);
      if (s.wrap > 0) {
        s.wrap = -s.wrap;
      }
      return s.pending !== 0 ? Z_OK : Z_STREAM_END;
    };
    var deflateEnd = (strm) => {
      if (deflateStateCheck(strm)) {
        return Z_STREAM_ERROR;
      }
      const status = strm.state.status;
      strm.state = null;
      return status === BUSY_STATE ? err(strm, Z_DATA_ERROR) : Z_OK;
    };
    var deflateSetDictionary = (strm, dictionary) => {
      let dictLength = dictionary.length;
      if (deflateStateCheck(strm)) {
        return Z_STREAM_ERROR;
      }
      const s = strm.state;
      const wrap = s.wrap;
      if (wrap === 2 || wrap === 1 && s.status !== INIT_STATE || s.lookahead) {
        return Z_STREAM_ERROR;
      }
      if (wrap === 1) {
        strm.adler = adler32(strm.adler, dictionary, dictLength, 0);
      }
      s.wrap = 0;
      if (dictLength >= s.w_size) {
        if (wrap === 0) {
          zero(s.head);
          s.strstart = 0;
          s.block_start = 0;
          s.insert = 0;
        }
        let tmpDict = new Uint8Array(s.w_size);
        tmpDict.set(dictionary.subarray(dictLength - s.w_size, dictLength), 0);
        dictionary = tmpDict;
        dictLength = s.w_size;
      }
      const avail = strm.avail_in;
      const next = strm.next_in;
      const input = strm.input;
      strm.avail_in = dictLength;
      strm.next_in = 0;
      strm.input = dictionary;
      fill_window(s);
      while (s.lookahead >= MIN_MATCH) {
        let str = s.strstart;
        let n = s.lookahead - (MIN_MATCH - 1);
        do {
          INSERT_STRING(s, str);
          str++;
        } while (--n);
        s.strstart = str;
        s.lookahead = MIN_MATCH - 1;
        fill_window(s);
      }
      s.strstart += s.lookahead;
      s.block_start = s.strstart;
      s.insert = s.lookahead;
      s.lookahead = 0;
      s.match_length = s.prev_length = MIN_MATCH - 1;
      s.match_available = 0;
      strm.next_in = next;
      strm.input = input;
      strm.avail_in = avail;
      s.wrap = wrap;
      return Z_OK;
    };
    module2.exports.deflateInit = deflateInit;
    module2.exports.deflateInit2 = deflateInit2;
    module2.exports.deflateReset = deflateReset;
    module2.exports.deflateResetKeep = deflateResetKeep;
    module2.exports.deflateSetHeader = deflateSetHeader;
    module2.exports.deflate = deflate;
    module2.exports.deflateEnd = deflateEnd;
    module2.exports.deflateSetDictionary = deflateSetDictionary;
    module2.exports.deflateInfo = "pako deflate (from Nodeca project)";
  }
});

// node_modules/@etothepii/satisfactory-file-parser/node_modules/pako/lib/utils/common.js
var require_common = __commonJS({
  "node_modules/@etothepii/satisfactory-file-parser/node_modules/pako/lib/utils/common.js"(exports2, module2) {
    "use strict";
    var _has = (obj, key) => {
      return Object.prototype.hasOwnProperty.call(obj, key);
    };
    module2.exports.assign = function(obj) {
      const sources = Array.prototype.slice.call(arguments, 1);
      while (sources.length) {
        const source = sources.shift();
        if (!source) {
          continue;
        }
        if (typeof source !== "object") {
          throw new TypeError(source + "must be non-object");
        }
        for (const p in source) {
          if (_has(source, p)) {
            obj[p] = source[p];
          }
        }
      }
      return obj;
    };
    module2.exports.flattenChunks = (chunks) => {
      let len = 0;
      for (let i = 0, l = chunks.length; i < l; i++) {
        len += chunks[i].length;
      }
      const result = new Uint8Array(len);
      for (let i = 0, pos2 = 0, l = chunks.length; i < l; i++) {
        let chunk = chunks[i];
        result.set(chunk, pos2);
        pos2 += chunk.length;
      }
      return result;
    };
  }
});

// node_modules/@etothepii/satisfactory-file-parser/node_modules/pako/lib/utils/strings.js
var require_strings = __commonJS({
  "node_modules/@etothepii/satisfactory-file-parser/node_modules/pako/lib/utils/strings.js"(exports2, module2) {
    "use strict";
    var STR_APPLY_UIA_OK = true;
    try {
      String.fromCharCode.apply(null, new Uint8Array(1));
    } catch (__) {
      STR_APPLY_UIA_OK = false;
    }
    var _utf8len = new Uint8Array(256);
    for (let q = 0; q < 256; q++) {
      _utf8len[q] = q >= 252 ? 6 : q >= 248 ? 5 : q >= 240 ? 4 : q >= 224 ? 3 : q >= 192 ? 2 : 1;
    }
    _utf8len[254] = _utf8len[255] = 1;
    module2.exports.string2buf = (str) => {
      if (typeof TextEncoder === "function" && TextEncoder.prototype.encode) {
        return new TextEncoder().encode(str);
      }
      let buf, c, c2, m_pos, i, str_len = str.length, buf_len = 0;
      for (m_pos = 0; m_pos < str_len; m_pos++) {
        c = str.charCodeAt(m_pos);
        if ((c & 64512) === 55296 && m_pos + 1 < str_len) {
          c2 = str.charCodeAt(m_pos + 1);
          if ((c2 & 64512) === 56320) {
            c = 65536 + (c - 55296 << 10) + (c2 - 56320);
            m_pos++;
          }
        }
        buf_len += c < 128 ? 1 : c < 2048 ? 2 : c < 65536 ? 3 : 4;
      }
      buf = new Uint8Array(buf_len);
      for (i = 0, m_pos = 0; i < buf_len; m_pos++) {
        c = str.charCodeAt(m_pos);
        if ((c & 64512) === 55296 && m_pos + 1 < str_len) {
          c2 = str.charCodeAt(m_pos + 1);
          if ((c2 & 64512) === 56320) {
            c = 65536 + (c - 55296 << 10) + (c2 - 56320);
            m_pos++;
          }
        }
        if (c < 128) {
          buf[i++] = c;
        } else if (c < 2048) {
          buf[i++] = 192 | c >>> 6;
          buf[i++] = 128 | c & 63;
        } else if (c < 65536) {
          buf[i++] = 224 | c >>> 12;
          buf[i++] = 128 | c >>> 6 & 63;
          buf[i++] = 128 | c & 63;
        } else {
          buf[i++] = 240 | c >>> 18;
          buf[i++] = 128 | c >>> 12 & 63;
          buf[i++] = 128 | c >>> 6 & 63;
          buf[i++] = 128 | c & 63;
        }
      }
      return buf;
    };
    var buf2binstring = (buf, len) => {
      if (len < 65534) {
        if (buf.subarray && STR_APPLY_UIA_OK) {
          return String.fromCharCode.apply(null, buf.length === len ? buf : buf.subarray(0, len));
        }
      }
      let result = "";
      for (let i = 0; i < len; i++) {
        result += String.fromCharCode(buf[i]);
      }
      return result;
    };
    module2.exports.buf2string = (buf, max) => {
      const len = max || buf.length;
      if (typeof TextDecoder === "function" && TextDecoder.prototype.decode) {
        return new TextDecoder().decode(buf.subarray(0, max));
      }
      let i, out2;
      const utf16buf = new Array(len * 2);
      for (out2 = 0, i = 0; i < len; ) {
        let c = buf[i++];
        if (c < 128) {
          utf16buf[out2++] = c;
          continue;
        }
        let c_len = _utf8len[c];
        if (c_len > 4) {
          utf16buf[out2++] = 65533;
          i += c_len - 1;
          continue;
        }
        c &= c_len === 2 ? 31 : c_len === 3 ? 15 : 7;
        while (c_len > 1 && i < len) {
          c = c << 6 | buf[i++] & 63;
          c_len--;
        }
        if (c_len > 1) {
          utf16buf[out2++] = 65533;
          continue;
        }
        if (c < 65536) {
          utf16buf[out2++] = c;
        } else {
          c -= 65536;
          utf16buf[out2++] = 55296 | c >> 10 & 1023;
          utf16buf[out2++] = 56320 | c & 1023;
        }
      }
      return buf2binstring(utf16buf, out2);
    };
    module2.exports.utf8border = (buf, max) => {
      max = max || buf.length;
      if (max > buf.length) {
        max = buf.length;
      }
      let pos2 = max - 1;
      while (pos2 >= 0 && (buf[pos2] & 192) === 128) {
        pos2--;
      }
      if (pos2 < 0) {
        return max;
      }
      if (pos2 === 0) {
        return max;
      }
      return pos2 + _utf8len[buf[pos2]] > max ? pos2 : max;
    };
  }
});

// node_modules/@etothepii/satisfactory-file-parser/node_modules/pako/lib/zlib/zstream.js
var require_zstream = __commonJS({
  "node_modules/@etothepii/satisfactory-file-parser/node_modules/pako/lib/zlib/zstream.js"(exports2, module2) {
    "use strict";
    function ZStream() {
      this.input = null;
      this.next_in = 0;
      this.avail_in = 0;
      this.total_in = 0;
      this.output = null;
      this.next_out = 0;
      this.avail_out = 0;
      this.total_out = 0;
      this.msg = "";
      this.state = null;
      this.data_type = 2;
      this.adler = 0;
    }
    module2.exports = ZStream;
  }
});

// node_modules/@etothepii/satisfactory-file-parser/node_modules/pako/lib/deflate.js
var require_deflate2 = __commonJS({
  "node_modules/@etothepii/satisfactory-file-parser/node_modules/pako/lib/deflate.js"(exports2, module2) {
    "use strict";
    var zlib_deflate = require_deflate();
    var utils = require_common();
    var strings = require_strings();
    var msg = require_messages();
    var ZStream = require_zstream();
    var toString = Object.prototype.toString;
    var {
      Z_NO_FLUSH,
      Z_SYNC_FLUSH,
      Z_FULL_FLUSH,
      Z_FINISH,
      Z_OK,
      Z_STREAM_END,
      Z_DEFAULT_COMPRESSION,
      Z_DEFAULT_STRATEGY,
      Z_DEFLATED
    } = require_constants();
    var defaultOptions = {
      level: Z_DEFAULT_COMPRESSION,
      method: Z_DEFLATED,
      chunkSize: 16384,
      windowBits: 15,
      memLevel: 8,
      strategy: Z_DEFAULT_STRATEGY,
      legacyHash: true
    };
    function Deflate(options) {
      this.options = utils.assign({}, defaultOptions, options || {});
      let opt = this.options;
      if (opt.raw && opt.windowBits > 0) {
        opt.windowBits = -opt.windowBits;
      } else if (opt.gzip && opt.windowBits > 0 && opt.windowBits < 16) {
        opt.windowBits += 16;
      }
      this.err = 0;
      this.msg = "";
      this.ended = false;
      this.chunks = [];
      this.strm = new ZStream();
      this.strm.avail_out = 0;
      let status = zlib_deflate.deflateInit2(
        this.strm,
        opt.level,
        opt.method,
        opt.windowBits,
        opt.memLevel,
        opt.strategy,
        opt.legacyHash
      );
      if (status !== Z_OK) {
        throw new Error(msg[status]);
      }
      if (opt.header) {
        zlib_deflate.deflateSetHeader(this.strm, opt.header);
      }
      if (opt.dictionary) {
        let dict;
        if (typeof opt.dictionary === "string") {
          dict = strings.string2buf(opt.dictionary);
        } else if (toString.call(opt.dictionary) === "[object ArrayBuffer]") {
          dict = new Uint8Array(opt.dictionary);
        } else {
          dict = opt.dictionary;
        }
        status = zlib_deflate.deflateSetDictionary(this.strm, dict);
        if (status !== Z_OK) {
          throw new Error(msg[status]);
        }
        this._dict_set = true;
      }
    }
    Deflate.prototype.push = function(data, flush_mode) {
      const strm = this.strm;
      const chunkSize = this.options.chunkSize;
      let status, _flush_mode;
      if (this.ended) {
        return false;
      }
      if (flush_mode === ~~flush_mode) _flush_mode = flush_mode;
      else _flush_mode = flush_mode === true ? Z_FINISH : Z_NO_FLUSH;
      if (typeof data === "string") {
        strm.input = strings.string2buf(data);
      } else if (toString.call(data) === "[object ArrayBuffer]") {
        strm.input = new Uint8Array(data);
      } else {
        strm.input = data;
      }
      strm.next_in = 0;
      strm.avail_in = strm.input.length;
      for (; ; ) {
        if (strm.avail_out === 0) {
          strm.output = new Uint8Array(chunkSize);
          strm.next_out = 0;
          strm.avail_out = chunkSize;
        }
        if ((_flush_mode === Z_SYNC_FLUSH || _flush_mode === Z_FULL_FLUSH) && strm.avail_out <= 6) {
          this.onData(strm.output.subarray(0, strm.next_out));
          strm.avail_out = 0;
          continue;
        }
        status = zlib_deflate.deflate(strm, _flush_mode);
        if (status === Z_STREAM_END) {
          if (strm.next_out > 0) {
            this.onData(strm.output.subarray(0, strm.next_out));
          }
          status = zlib_deflate.deflateEnd(this.strm);
          this.onEnd(status);
          this.ended = true;
          return status === Z_OK;
        }
        if (strm.avail_out === 0) {
          this.onData(strm.output);
          continue;
        }
        if (_flush_mode > 0 && strm.next_out > 0) {
          this.onData(strm.output.subarray(0, strm.next_out));
          strm.avail_out = 0;
          continue;
        }
        if (strm.avail_in === 0) break;
      }
      return true;
    };
    Deflate.prototype.onData = function(chunk) {
      this.chunks.push(chunk);
    };
    Deflate.prototype.onEnd = function(status) {
      if (status === Z_OK) {
        this.result = utils.flattenChunks(this.chunks);
      }
      this.chunks = [];
      this.err = status;
      this.msg = this.strm.msg;
    };
    function deflate(input, options) {
      const deflator = new Deflate(options);
      deflator.push(input, true);
      if (deflator.err) {
        throw deflator.msg || msg[deflator.err];
      }
      return deflator.result;
    }
    function deflateRaw(input, options) {
      options = options || {};
      options.raw = true;
      return deflate(input, options);
    }
    function gzip(input, options) {
      options = options || {};
      options.gzip = true;
      return deflate(input, options);
    }
    module2.exports.Deflate = Deflate;
    module2.exports.deflate = deflate;
    module2.exports.deflateRaw = deflateRaw;
    module2.exports.gzip = gzip;
    module2.exports.constants = require_constants();
  }
});

// node_modules/@etothepii/satisfactory-file-parser/node_modules/pako/lib/zlib/inffast.js
var require_inffast = __commonJS({
  "node_modules/@etothepii/satisfactory-file-parser/node_modules/pako/lib/zlib/inffast.js"(exports2, module2) {
    "use strict";
    var BAD = 16209;
    var TYPE = 16191;
    module2.exports = function inflate_fast(strm, start) {
      let _in;
      let last;
      let _out;
      let beg;
      let end;
      let dmax;
      let wsize;
      let whave;
      let wnext;
      let s_window;
      let hold;
      let bits;
      let lcode;
      let dcode;
      let lmask;
      let dmask;
      let here;
      let op;
      let len;
      let dist;
      let from;
      let from_source;
      let input, output;
      const state = strm.state;
      _in = strm.next_in;
      input = strm.input;
      last = _in + (strm.avail_in - 5);
      _out = strm.next_out;
      output = strm.output;
      beg = _out - (start - strm.avail_out);
      end = _out + (strm.avail_out - 257);
      dmax = state.dmax;
      wsize = state.wsize;
      whave = state.whave;
      wnext = state.wnext;
      s_window = state.window;
      hold = state.hold;
      bits = state.bits;
      lcode = state.lencode;
      dcode = state.distcode;
      lmask = (1 << state.lenbits) - 1;
      dmask = (1 << state.distbits) - 1;
      top:
        do {
          if (bits < 15) {
            hold += input[_in++] << bits;
            bits += 8;
            hold += input[_in++] << bits;
            bits += 8;
          }
          here = lcode[hold & lmask];
          dolen:
            for (; ; ) {
              op = here >>> 24;
              hold >>>= op;
              bits -= op;
              op = here >>> 16 & 255;
              if (op === 0) {
                output[_out++] = here & 65535;
              } else if (op & 16) {
                len = here & 65535;
                op &= 15;
                if (op) {
                  if (bits < op) {
                    hold += input[_in++] << bits;
                    bits += 8;
                  }
                  len += hold & (1 << op) - 1;
                  hold >>>= op;
                  bits -= op;
                }
                if (bits < 15) {
                  hold += input[_in++] << bits;
                  bits += 8;
                  hold += input[_in++] << bits;
                  bits += 8;
                }
                here = dcode[hold & dmask];
                dodist:
                  for (; ; ) {
                    op = here >>> 24;
                    hold >>>= op;
                    bits -= op;
                    op = here >>> 16 & 255;
                    if (op & 16) {
                      dist = here & 65535;
                      op &= 15;
                      if (bits < op) {
                        hold += input[_in++] << bits;
                        bits += 8;
                        if (bits < op) {
                          hold += input[_in++] << bits;
                          bits += 8;
                        }
                      }
                      dist += hold & (1 << op) - 1;
                      if (dist > dmax) {
                        strm.msg = "invalid distance too far back";
                        state.mode = BAD;
                        break top;
                      }
                      hold >>>= op;
                      bits -= op;
                      op = _out - beg;
                      if (dist > op) {
                        op = dist - op;
                        if (op > whave) {
                          if (state.sane) {
                            strm.msg = "invalid distance too far back";
                            state.mode = BAD;
                            break top;
                          }
                        }
                        from = 0;
                        from_source = s_window;
                        if (wnext === 0) {
                          from += wsize - op;
                          if (op < len) {
                            len -= op;
                            do {
                              output[_out++] = s_window[from++];
                            } while (--op);
                            from = _out - dist;
                            from_source = output;
                          }
                        } else if (wnext < op) {
                          from += wsize + wnext - op;
                          op -= wnext;
                          if (op < len) {
                            len -= op;
                            do {
                              output[_out++] = s_window[from++];
                            } while (--op);
                            from = 0;
                            if (wnext < len) {
                              op = wnext;
                              len -= op;
                              do {
                                output[_out++] = s_window[from++];
                              } while (--op);
                              from = _out - dist;
                              from_source = output;
                            }
                          }
                        } else {
                          from += wnext - op;
                          if (op < len) {
                            len -= op;
                            do {
                              output[_out++] = s_window[from++];
                            } while (--op);
                            from = _out - dist;
                            from_source = output;
                          }
                        }
                        while (len > 2) {
                          output[_out++] = from_source[from++];
                          output[_out++] = from_source[from++];
                          output[_out++] = from_source[from++];
                          len -= 3;
                        }
                        if (len) {
                          output[_out++] = from_source[from++];
                          if (len > 1) {
                            output[_out++] = from_source[from++];
                          }
                        }
                      } else {
                        from = _out - dist;
                        do {
                          output[_out++] = output[from++];
                          output[_out++] = output[from++];
                          output[_out++] = output[from++];
                          len -= 3;
                        } while (len > 2);
                        if (len) {
                          output[_out++] = output[from++];
                          if (len > 1) {
                            output[_out++] = output[from++];
                          }
                        }
                      }
                    } else if ((op & 64) === 0) {
                      here = dcode[(here & 65535) + (hold & (1 << op) - 1)];
                      continue dodist;
                    } else {
                      strm.msg = "invalid distance code";
                      state.mode = BAD;
                      break top;
                    }
                    break;
                  }
              } else if ((op & 64) === 0) {
                here = lcode[(here & 65535) + (hold & (1 << op) - 1)];
                continue dolen;
              } else if (op & 32) {
                state.mode = TYPE;
                break top;
              } else {
                strm.msg = "invalid literal/length code";
                state.mode = BAD;
                break top;
              }
              break;
            }
        } while (_in < last && _out < end);
      len = bits >> 3;
      _in -= len;
      bits -= len << 3;
      hold &= (1 << bits) - 1;
      strm.next_in = _in;
      strm.next_out = _out;
      strm.avail_in = _in < last ? 5 + (last - _in) : 5 - (_in - last);
      strm.avail_out = _out < end ? 257 + (end - _out) : 257 - (_out - end);
      state.hold = hold;
      state.bits = bits;
      return;
    };
  }
});

// node_modules/@etothepii/satisfactory-file-parser/node_modules/pako/lib/zlib/inftrees.js
var require_inftrees = __commonJS({
  "node_modules/@etothepii/satisfactory-file-parser/node_modules/pako/lib/zlib/inftrees.js"(exports2, module2) {
    "use strict";
    var MAXBITS = 15;
    var ENOUGH_LENS = 852;
    var ENOUGH_DISTS = 592;
    var CODES = 0;
    var LENS = 1;
    var DISTS = 2;
    var lbase = new Uint16Array([
      /* Length codes 257..285 base */
      3,
      4,
      5,
      6,
      7,
      8,
      9,
      10,
      11,
      13,
      15,
      17,
      19,
      23,
      27,
      31,
      35,
      43,
      51,
      59,
      67,
      83,
      99,
      115,
      131,
      163,
      195,
      227,
      258,
      0,
      0
    ]);
    var lext = new Uint8Array([
      /* Length codes 257..285 extra */
      16,
      16,
      16,
      16,
      16,
      16,
      16,
      16,
      17,
      17,
      17,
      17,
      18,
      18,
      18,
      18,
      19,
      19,
      19,
      19,
      20,
      20,
      20,
      20,
      21,
      21,
      21,
      21,
      16,
      199,
      75
    ]);
    var dbase = new Uint16Array([
      /* Distance codes 0..29 base */
      1,
      2,
      3,
      4,
      5,
      7,
      9,
      13,
      17,
      25,
      33,
      49,
      65,
      97,
      129,
      193,
      257,
      385,
      513,
      769,
      1025,
      1537,
      2049,
      3073,
      4097,
      6145,
      8193,
      12289,
      16385,
      24577,
      0,
      0
    ]);
    var dext = new Uint8Array([
      /* Distance codes 0..29 extra */
      16,
      16,
      16,
      16,
      17,
      17,
      18,
      18,
      19,
      19,
      20,
      20,
      21,
      21,
      22,
      22,
      23,
      23,
      24,
      24,
      25,
      25,
      26,
      26,
      27,
      27,
      28,
      28,
      29,
      29,
      64,
      64
    ]);
    var inflate_table = (type, lens, lens_index, codes, table, table_index, work, opts) => {
      const bits = opts.bits;
      let len = 0;
      let sym = 0;
      let min = 0, max = 0;
      let root = 0;
      let curr = 0;
      let drop = 0;
      let left = 0;
      let used = 0;
      let huff = 0;
      let incr;
      let fill;
      let low;
      let mask;
      let next;
      let base = null;
      let match;
      const count = new Uint16Array(MAXBITS + 1);
      const offs = new Uint16Array(MAXBITS + 1);
      let extra = null;
      let here_bits, here_op, here_val;
      for (len = 0; len <= MAXBITS; len++) {
        count[len] = 0;
      }
      for (sym = 0; sym < codes; sym++) {
        count[lens[lens_index + sym]]++;
      }
      root = bits;
      for (max = MAXBITS; max >= 1; max--) {
        if (count[max] !== 0) {
          break;
        }
      }
      if (root > max) {
        root = max;
      }
      if (max === 0) {
        table[table_index++] = 1 << 24 | 64 << 16 | 0;
        table[table_index++] = 1 << 24 | 64 << 16 | 0;
        opts.bits = 1;
        return 0;
      }
      for (min = 1; min < max; min++) {
        if (count[min] !== 0) {
          break;
        }
      }
      if (root < min) {
        root = min;
      }
      left = 1;
      for (len = 1; len <= MAXBITS; len++) {
        left <<= 1;
        left -= count[len];
        if (left < 0) {
          return -1;
        }
      }
      if (left > 0 && (type === CODES || max !== 1)) {
        return -1;
      }
      offs[1] = 0;
      for (len = 1; len < MAXBITS; len++) {
        offs[len + 1] = offs[len] + count[len];
      }
      for (sym = 0; sym < codes; sym++) {
        if (lens[lens_index + sym] !== 0) {
          work[offs[lens[lens_index + sym]]++] = sym;
        }
      }
      if (type === CODES) {
        base = extra = work;
        match = 20;
      } else if (type === LENS) {
        base = lbase;
        extra = lext;
        match = 257;
      } else {
        base = dbase;
        extra = dext;
        match = 0;
      }
      huff = 0;
      sym = 0;
      len = min;
      next = table_index;
      curr = root;
      drop = 0;
      low = -1;
      used = 1 << root;
      mask = used - 1;
      if (type === LENS && used > ENOUGH_LENS || type === DISTS && used > ENOUGH_DISTS) {
        return 1;
      }
      for (; ; ) {
        here_bits = len - drop;
        if (work[sym] + 1 < match) {
          here_op = 0;
          here_val = work[sym];
        } else if (work[sym] >= match) {
          here_op = extra[work[sym] - match];
          here_val = base[work[sym] - match];
        } else {
          here_op = 32 + 64;
          here_val = 0;
        }
        incr = 1 << len - drop;
        fill = 1 << curr;
        min = fill;
        do {
          fill -= incr;
          table[next + (huff >> drop) + fill] = here_bits << 24 | here_op << 16 | here_val | 0;
        } while (fill !== 0);
        incr = 1 << len - 1;
        while (huff & incr) {
          incr >>= 1;
        }
        if (incr !== 0) {
          huff &= incr - 1;
          huff += incr;
        } else {
          huff = 0;
        }
        sym++;
        if (--count[len] === 0) {
          if (len === max) {
            break;
          }
          len = lens[lens_index + work[sym]];
        }
        if (len > root && (huff & mask) !== low) {
          if (drop === 0) {
            drop = root;
          }
          next += min;
          curr = len - drop;
          left = 1 << curr;
          while (curr + drop < max) {
            left -= count[curr + drop];
            if (left <= 0) {
              break;
            }
            curr++;
            left <<= 1;
          }
          used += 1 << curr;
          if (type === LENS && used > ENOUGH_LENS || type === DISTS && used > ENOUGH_DISTS) {
            return 1;
          }
          low = huff & mask;
          table[low] = root << 24 | curr << 16 | next - table_index | 0;
        }
      }
      if (huff !== 0) {
        table[next + huff] = len - drop << 24 | 64 << 16 | 0;
      }
      opts.bits = root;
      return 0;
    };
    module2.exports = inflate_table;
  }
});

// node_modules/@etothepii/satisfactory-file-parser/node_modules/pako/lib/zlib/inflate.js
var require_inflate = __commonJS({
  "node_modules/@etothepii/satisfactory-file-parser/node_modules/pako/lib/zlib/inflate.js"(exports2, module2) {
    "use strict";
    var adler32 = require_adler32();
    var crc32 = require_crc32();
    var inflate_fast = require_inffast();
    var inflate_table = require_inftrees();
    var CODES = 0;
    var LENS = 1;
    var DISTS = 2;
    var {
      Z_FINISH,
      Z_BLOCK,
      Z_TREES,
      Z_OK,
      Z_STREAM_END,
      Z_NEED_DICT,
      Z_STREAM_ERROR,
      Z_DATA_ERROR,
      Z_MEM_ERROR,
      Z_BUF_ERROR,
      Z_DEFLATED
    } = require_constants();
    var HEAD = 16180;
    var FLAGS = 16181;
    var TIME = 16182;
    var OS = 16183;
    var EXLEN = 16184;
    var EXTRA = 16185;
    var NAME = 16186;
    var COMMENT = 16187;
    var HCRC = 16188;
    var DICTID = 16189;
    var DICT = 16190;
    var TYPE = 16191;
    var TYPEDO = 16192;
    var STORED = 16193;
    var COPY_ = 16194;
    var COPY = 16195;
    var TABLE = 16196;
    var LENLENS = 16197;
    var CODELENS = 16198;
    var LEN_ = 16199;
    var LEN = 16200;
    var LENEXT = 16201;
    var DIST = 16202;
    var DISTEXT = 16203;
    var MATCH = 16204;
    var LIT = 16205;
    var CHECK = 16206;
    var LENGTH = 16207;
    var DONE = 16208;
    var BAD = 16209;
    var MEM = 16210;
    var SYNC = 16211;
    var ENOUGH_LENS = 852;
    var ENOUGH_DISTS = 592;
    var MAX_WBITS = 15;
    var DEF_WBITS = MAX_WBITS;
    var zswap32 = (q) => {
      return (q >>> 24 & 255) + (q >>> 8 & 65280) + ((q & 65280) << 8) + ((q & 255) << 24);
    };
    function InflateState() {
      this.strm = null;
      this.mode = 0;
      this.last = false;
      this.wrap = 0;
      this.havedict = false;
      this.flags = 0;
      this.dmax = 0;
      this.check = 0;
      this.total = 0;
      this.head = null;
      this.wbits = 0;
      this.wsize = 0;
      this.whave = 0;
      this.wnext = 0;
      this.window = null;
      this.hold = 0;
      this.bits = 0;
      this.length = 0;
      this.offset = 0;
      this.extra = 0;
      this.lencode = null;
      this.distcode = null;
      this.lenbits = 0;
      this.distbits = 0;
      this.ncode = 0;
      this.nlen = 0;
      this.ndist = 0;
      this.have = 0;
      this.next = null;
      this.lens = new Uint16Array(320);
      this.work = new Uint16Array(288);
      this.lendyn = null;
      this.distdyn = null;
      this.sane = 0;
      this.back = 0;
      this.was = 0;
    }
    var inflateStateCheck = (strm) => {
      if (!strm) {
        return 1;
      }
      const state = strm.state;
      if (!state || state.strm !== strm || state.mode < HEAD || state.mode > SYNC) {
        return 1;
      }
      return 0;
    };
    var inflateResetKeep = (strm) => {
      if (inflateStateCheck(strm)) {
        return Z_STREAM_ERROR;
      }
      const state = strm.state;
      strm.total_in = strm.total_out = state.total = 0;
      strm.msg = "";
      if (state.wrap) {
        strm.adler = state.wrap & 1;
      }
      state.mode = HEAD;
      state.last = 0;
      state.havedict = 0;
      state.flags = -1;
      state.dmax = 32768;
      state.head = null;
      state.hold = 0;
      state.bits = 0;
      state.lencode = state.lendyn = new Int32Array(ENOUGH_LENS);
      state.distcode = state.distdyn = new Int32Array(ENOUGH_DISTS);
      state.sane = 1;
      state.back = -1;
      return Z_OK;
    };
    var inflateReset = (strm) => {
      if (inflateStateCheck(strm)) {
        return Z_STREAM_ERROR;
      }
      const state = strm.state;
      state.wsize = 0;
      state.whave = 0;
      state.wnext = 0;
      return inflateResetKeep(strm);
    };
    var inflateReset2 = (strm, windowBits) => {
      let wrap;
      if (inflateStateCheck(strm)) {
        return Z_STREAM_ERROR;
      }
      const state = strm.state;
      if (windowBits < 0) {
        wrap = 0;
        windowBits = -windowBits;
      } else {
        wrap = (windowBits >> 4) + 5;
        if (windowBits < 48) {
          windowBits &= 15;
        }
      }
      if (windowBits && (windowBits < 8 || windowBits > 15)) {
        return Z_STREAM_ERROR;
      }
      if (state.window !== null && state.wbits !== windowBits) {
        state.window = null;
      }
      state.wrap = wrap;
      state.wbits = windowBits;
      return inflateReset(strm);
    };
    var inflateInit2 = (strm, windowBits) => {
      if (!strm) {
        return Z_STREAM_ERROR;
      }
      const state = new InflateState();
      strm.state = state;
      state.strm = strm;
      state.window = null;
      state.mode = HEAD;
      const ret = inflateReset2(strm, windowBits);
      if (ret !== Z_OK) {
        strm.state = null;
      }
      return ret;
    };
    var inflateInit = (strm) => {
      return inflateInit2(strm, DEF_WBITS);
    };
    var virgin = true;
    var lenfix;
    var distfix;
    var fixedtables = (state) => {
      if (virgin) {
        lenfix = new Int32Array(512);
        distfix = new Int32Array(32);
        let sym = 0;
        while (sym < 144) {
          state.lens[sym++] = 8;
        }
        while (sym < 256) {
          state.lens[sym++] = 9;
        }
        while (sym < 280) {
          state.lens[sym++] = 7;
        }
        while (sym < 288) {
          state.lens[sym++] = 8;
        }
        inflate_table(LENS, state.lens, 0, 288, lenfix, 0, state.work, { bits: 9 });
        sym = 0;
        while (sym < 32) {
          state.lens[sym++] = 5;
        }
        inflate_table(DISTS, state.lens, 0, 32, distfix, 0, state.work, { bits: 5 });
        virgin = false;
      }
      state.lencode = lenfix;
      state.lenbits = 9;
      state.distcode = distfix;
      state.distbits = 5;
    };
    var updatewindow = (strm, src, end, copy) => {
      let dist;
      const state = strm.state;
      if (state.window === null) {
        state.window = new Uint8Array(1 << state.wbits);
      }
      if (state.wsize === 0) {
        state.wsize = 1 << state.wbits;
        state.wnext = 0;
        state.whave = 0;
      }
      if (copy >= state.wsize) {
        state.window.set(src.subarray(end - state.wsize, end), 0);
        state.wnext = 0;
        state.whave = state.wsize;
      } else {
        dist = state.wsize - state.wnext;
        if (dist > copy) {
          dist = copy;
        }
        state.window.set(src.subarray(end - copy, end - copy + dist), state.wnext);
        copy -= dist;
        if (copy) {
          state.window.set(src.subarray(end - copy, end), 0);
          state.wnext = copy;
          state.whave = state.wsize;
        } else {
          state.wnext += dist;
          if (state.wnext === state.wsize) {
            state.wnext = 0;
          }
          if (state.whave < state.wsize) {
            state.whave += dist;
          }
        }
      }
      return 0;
    };
    var inflate = (strm, flush) => {
      let state;
      let input, output;
      let next;
      let put;
      let have, left;
      let hold;
      let bits;
      let _in, _out;
      let copy;
      let from;
      let from_source;
      let here = 0;
      let here_bits, here_op, here_val;
      let last_bits, last_op, last_val;
      let len;
      let ret;
      const hbuf = new Uint8Array(4);
      let opts;
      let n;
      const order = (
        /* permutation of code lengths */
        new Uint8Array([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15])
      );
      if (inflateStateCheck(strm) || !strm.output || !strm.input && strm.avail_in !== 0) {
        return Z_STREAM_ERROR;
      }
      state = strm.state;
      if (state.mode === TYPE) {
        state.mode = TYPEDO;
      }
      put = strm.next_out;
      output = strm.output;
      left = strm.avail_out;
      next = strm.next_in;
      input = strm.input;
      have = strm.avail_in;
      hold = state.hold;
      bits = state.bits;
      _in = have;
      _out = left;
      ret = Z_OK;
      inf_leave:
        for (; ; ) {
          switch (state.mode) {
            case HEAD:
              if (state.wrap === 0) {
                state.mode = TYPEDO;
                break;
              }
              while (bits < 16) {
                if (have === 0) {
                  break inf_leave;
                }
                have--;
                hold += input[next++] << bits;
                bits += 8;
              }
              if (state.wrap & 2 && hold === 35615) {
                if (state.wbits === 0) {
                  state.wbits = 15;
                }
                state.check = 0;
                hbuf[0] = hold & 255;
                hbuf[1] = hold >>> 8 & 255;
                state.check = crc32(state.check, hbuf, 2, 0);
                hold = 0;
                bits = 0;
                state.mode = FLAGS;
                break;
              }
              if (state.head) {
                state.head.done = false;
              }
              if (!(state.wrap & 1) || /* check if zlib header allowed */
              (((hold & 255) << 8) + (hold >> 8)) % 31) {
                strm.msg = "incorrect header check";
                state.mode = BAD;
                break;
              }
              if ((hold & 15) !== Z_DEFLATED) {
                strm.msg = "unknown compression method";
                state.mode = BAD;
                break;
              }
              hold >>>= 4;
              bits -= 4;
              len = (hold & 15) + 8;
              if (state.wbits === 0) {
                state.wbits = len;
              }
              if (len > 15 || len > state.wbits) {
                strm.msg = "invalid window size";
                state.mode = BAD;
                break;
              }
              state.dmax = 1 << state.wbits;
              state.flags = 0;
              strm.adler = state.check = 1;
              state.mode = hold & 512 ? DICTID : TYPE;
              hold = 0;
              bits = 0;
              break;
            case FLAGS:
              while (bits < 16) {
                if (have === 0) {
                  break inf_leave;
                }
                have--;
                hold += input[next++] << bits;
                bits += 8;
              }
              state.flags = hold;
              if ((state.flags & 255) !== Z_DEFLATED) {
                strm.msg = "unknown compression method";
                state.mode = BAD;
                break;
              }
              if (state.flags & 57344) {
                strm.msg = "unknown header flags set";
                state.mode = BAD;
                break;
              }
              if (state.head) {
                state.head.text = hold >> 8 & 1;
              }
              if (state.flags & 512 && state.wrap & 4) {
                hbuf[0] = hold & 255;
                hbuf[1] = hold >>> 8 & 255;
                state.check = crc32(state.check, hbuf, 2, 0);
              }
              hold = 0;
              bits = 0;
              state.mode = TIME;
            /* falls through */
            case TIME:
              while (bits < 32) {
                if (have === 0) {
                  break inf_leave;
                }
                have--;
                hold += input[next++] << bits;
                bits += 8;
              }
              if (state.head) {
                state.head.time = hold;
              }
              if (state.flags & 512 && state.wrap & 4) {
                hbuf[0] = hold & 255;
                hbuf[1] = hold >>> 8 & 255;
                hbuf[2] = hold >>> 16 & 255;
                hbuf[3] = hold >>> 24 & 255;
                state.check = crc32(state.check, hbuf, 4, 0);
              }
              hold = 0;
              bits = 0;
              state.mode = OS;
            /* falls through */
            case OS:
              while (bits < 16) {
                if (have === 0) {
                  break inf_leave;
                }
                have--;
                hold += input[next++] << bits;
                bits += 8;
              }
              if (state.head) {
                state.head.xflags = hold & 255;
                state.head.os = hold >> 8;
              }
              if (state.flags & 512 && state.wrap & 4) {
                hbuf[0] = hold & 255;
                hbuf[1] = hold >>> 8 & 255;
                state.check = crc32(state.check, hbuf, 2, 0);
              }
              hold = 0;
              bits = 0;
              state.mode = EXLEN;
            /* falls through */
            case EXLEN:
              if (state.flags & 1024) {
                while (bits < 16) {
                  if (have === 0) {
                    break inf_leave;
                  }
                  have--;
                  hold += input[next++] << bits;
                  bits += 8;
                }
                state.length = hold;
                if (state.head) {
                  state.head.extra_len = hold;
                }
                if (state.flags & 512 && state.wrap & 4) {
                  hbuf[0] = hold & 255;
                  hbuf[1] = hold >>> 8 & 255;
                  state.check = crc32(state.check, hbuf, 2, 0);
                }
                hold = 0;
                bits = 0;
              } else if (state.head) {
                state.head.extra = null;
              }
              state.mode = EXTRA;
            /* falls through */
            case EXTRA:
              if (state.flags & 1024) {
                copy = state.length;
                if (copy > have) {
                  copy = have;
                }
                if (copy) {
                  if (state.head) {
                    len = state.head.extra_len - state.length;
                    if (!state.head.extra) {
                      state.head.extra = new Uint8Array(state.head.extra_len);
                    }
                    state.head.extra.set(
                      input.subarray(
                        next,
                        // extra field is limited to 65536 bytes
                        // - no need for additional size check
                        next + copy
                      ),
                      /*len + copy > state.head.extra_max - len ? state.head.extra_max : copy,*/
                      len
                    );
                  }
                  if (state.flags & 512 && state.wrap & 4) {
                    state.check = crc32(state.check, input, copy, next);
                  }
                  have -= copy;
                  next += copy;
                  state.length -= copy;
                }
                if (state.length) {
                  break inf_leave;
                }
              }
              state.length = 0;
              state.mode = NAME;
            /* falls through */
            case NAME:
              if (state.flags & 2048) {
                if (have === 0) {
                  break inf_leave;
                }
                copy = 0;
                do {
                  len = input[next + copy++];
                  if (state.head && len && state.length < 65536) {
                    state.head.name += String.fromCharCode(len);
                  }
                } while (len && copy < have);
                if (state.flags & 512 && state.wrap & 4) {
                  state.check = crc32(state.check, input, copy, next);
                }
                have -= copy;
                next += copy;
                if (len) {
                  break inf_leave;
                }
              } else if (state.head) {
                state.head.name = null;
              }
              state.length = 0;
              state.mode = COMMENT;
            /* falls through */
            case COMMENT:
              if (state.flags & 4096) {
                if (have === 0) {
                  break inf_leave;
                }
                copy = 0;
                do {
                  len = input[next + copy++];
                  if (state.head && len && state.length < 65536) {
                    state.head.comment += String.fromCharCode(len);
                  }
                } while (len && copy < have);
                if (state.flags & 512 && state.wrap & 4) {
                  state.check = crc32(state.check, input, copy, next);
                }
                have -= copy;
                next += copy;
                if (len) {
                  break inf_leave;
                }
              } else if (state.head) {
                state.head.comment = null;
              }
              state.mode = HCRC;
            /* falls through */
            case HCRC:
              if (state.flags & 512) {
                while (bits < 16) {
                  if (have === 0) {
                    break inf_leave;
                  }
                  have--;
                  hold += input[next++] << bits;
                  bits += 8;
                }
                if (state.wrap & 4 && hold !== (state.check & 65535)) {
                  strm.msg = "header crc mismatch";
                  state.mode = BAD;
                  break;
                }
                hold = 0;
                bits = 0;
              }
              if (state.head) {
                state.head.hcrc = state.flags >> 9 & 1;
                state.head.done = true;
              }
              strm.adler = state.check = 0;
              state.mode = TYPE;
              break;
            case DICTID:
              while (bits < 32) {
                if (have === 0) {
                  break inf_leave;
                }
                have--;
                hold += input[next++] << bits;
                bits += 8;
              }
              strm.adler = state.check = zswap32(hold);
              hold = 0;
              bits = 0;
              state.mode = DICT;
            /* falls through */
            case DICT:
              if (state.havedict === 0) {
                strm.next_out = put;
                strm.avail_out = left;
                strm.next_in = next;
                strm.avail_in = have;
                state.hold = hold;
                state.bits = bits;
                return Z_NEED_DICT;
              }
              strm.adler = state.check = 1;
              state.mode = TYPE;
            /* falls through */
            case TYPE:
              if (flush === Z_BLOCK || flush === Z_TREES) {
                break inf_leave;
              }
            /* falls through */
            case TYPEDO:
              if (state.last) {
                hold >>>= bits & 7;
                bits -= bits & 7;
                state.mode = CHECK;
                break;
              }
              while (bits < 3) {
                if (have === 0) {
                  break inf_leave;
                }
                have--;
                hold += input[next++] << bits;
                bits += 8;
              }
              state.last = hold & 1;
              hold >>>= 1;
              bits -= 1;
              switch (hold & 3) {
                case 0:
                  state.mode = STORED;
                  break;
                case 1:
                  fixedtables(state);
                  state.mode = LEN_;
                  if (flush === Z_TREES) {
                    hold >>>= 2;
                    bits -= 2;
                    break inf_leave;
                  }
                  break;
                case 2:
                  state.mode = TABLE;
                  break;
                case 3:
                  strm.msg = "invalid block type";
                  state.mode = BAD;
              }
              hold >>>= 2;
              bits -= 2;
              break;
            case STORED:
              hold >>>= bits & 7;
              bits -= bits & 7;
              while (bits < 32) {
                if (have === 0) {
                  break inf_leave;
                }
                have--;
                hold += input[next++] << bits;
                bits += 8;
              }
              if ((hold & 65535) !== (hold >>> 16 ^ 65535)) {
                strm.msg = "invalid stored block lengths";
                state.mode = BAD;
                break;
              }
              state.length = hold & 65535;
              hold = 0;
              bits = 0;
              state.mode = COPY_;
              if (flush === Z_TREES) {
                break inf_leave;
              }
            /* falls through */
            case COPY_:
              state.mode = COPY;
            /* falls through */
            case COPY:
              copy = state.length;
              if (copy) {
                if (copy > have) {
                  copy = have;
                }
                if (copy > left) {
                  copy = left;
                }
                if (copy === 0) {
                  break inf_leave;
                }
                output.set(input.subarray(next, next + copy), put);
                have -= copy;
                next += copy;
                left -= copy;
                put += copy;
                state.length -= copy;
                break;
              }
              state.mode = TYPE;
              break;
            case TABLE:
              while (bits < 14) {
                if (have === 0) {
                  break inf_leave;
                }
                have--;
                hold += input[next++] << bits;
                bits += 8;
              }
              state.nlen = (hold & 31) + 257;
              hold >>>= 5;
              bits -= 5;
              state.ndist = (hold & 31) + 1;
              hold >>>= 5;
              bits -= 5;
              state.ncode = (hold & 15) + 4;
              hold >>>= 4;
              bits -= 4;
              if (state.nlen > 286 || state.ndist > 30) {
                strm.msg = "too many length or distance symbols";
                state.mode = BAD;
                break;
              }
              state.have = 0;
              state.mode = LENLENS;
            /* falls through */
            case LENLENS:
              while (state.have < state.ncode) {
                while (bits < 3) {
                  if (have === 0) {
                    break inf_leave;
                  }
                  have--;
                  hold += input[next++] << bits;
                  bits += 8;
                }
                state.lens[order[state.have++]] = hold & 7;
                hold >>>= 3;
                bits -= 3;
              }
              while (state.have < 19) {
                state.lens[order[state.have++]] = 0;
              }
              state.lencode = state.lendyn;
              state.lenbits = 7;
              opts = { bits: state.lenbits };
              ret = inflate_table(CODES, state.lens, 0, 19, state.lencode, 0, state.work, opts);
              state.lenbits = opts.bits;
              if (ret) {
                strm.msg = "invalid code lengths set";
                state.mode = BAD;
                break;
              }
              state.have = 0;
              state.mode = CODELENS;
            /* falls through */
            case CODELENS:
              while (state.have < state.nlen + state.ndist) {
                for (; ; ) {
                  here = state.lencode[hold & (1 << state.lenbits) - 1];
                  here_bits = here >>> 24;
                  here_op = here >>> 16 & 255;
                  here_val = here & 65535;
                  if (here_bits <= bits) {
                    break;
                  }
                  if (have === 0) {
                    break inf_leave;
                  }
                  have--;
                  hold += input[next++] << bits;
                  bits += 8;
                }
                if (here_val < 16) {
                  hold >>>= here_bits;
                  bits -= here_bits;
                  state.lens[state.have++] = here_val;
                } else {
                  if (here_val === 16) {
                    n = here_bits + 2;
                    while (bits < n) {
                      if (have === 0) {
                        break inf_leave;
                      }
                      have--;
                      hold += input[next++] << bits;
                      bits += 8;
                    }
                    hold >>>= here_bits;
                    bits -= here_bits;
                    if (state.have === 0) {
                      strm.msg = "invalid bit length repeat";
                      state.mode = BAD;
                      break;
                    }
                    len = state.lens[state.have - 1];
                    copy = 3 + (hold & 3);
                    hold >>>= 2;
                    bits -= 2;
                  } else if (here_val === 17) {
                    n = here_bits + 3;
                    while (bits < n) {
                      if (have === 0) {
                        break inf_leave;
                      }
                      have--;
                      hold += input[next++] << bits;
                      bits += 8;
                    }
                    hold >>>= here_bits;
                    bits -= here_bits;
                    len = 0;
                    copy = 3 + (hold & 7);
                    hold >>>= 3;
                    bits -= 3;
                  } else {
                    n = here_bits + 7;
                    while (bits < n) {
                      if (have === 0) {
                        break inf_leave;
                      }
                      have--;
                      hold += input[next++] << bits;
                      bits += 8;
                    }
                    hold >>>= here_bits;
                    bits -= here_bits;
                    len = 0;
                    copy = 11 + (hold & 127);
                    hold >>>= 7;
                    bits -= 7;
                  }
                  if (state.have + copy > state.nlen + state.ndist) {
                    strm.msg = "invalid bit length repeat";
                    state.mode = BAD;
                    break;
                  }
                  while (copy--) {
                    state.lens[state.have++] = len;
                  }
                }
              }
              if (state.mode === BAD) {
                break;
              }
              if (state.lens[256] === 0) {
                strm.msg = "invalid code -- missing end-of-block";
                state.mode = BAD;
                break;
              }
              state.lenbits = 9;
              opts = { bits: state.lenbits };
              ret = inflate_table(LENS, state.lens, 0, state.nlen, state.lencode, 0, state.work, opts);
              state.lenbits = opts.bits;
              if (ret) {
                strm.msg = "invalid literal/lengths set";
                state.mode = BAD;
                break;
              }
              state.distbits = 6;
              state.distcode = state.distdyn;
              opts = { bits: state.distbits };
              ret = inflate_table(DISTS, state.lens, state.nlen, state.ndist, state.distcode, 0, state.work, opts);
              state.distbits = opts.bits;
              if (ret) {
                strm.msg = "invalid distances set";
                state.mode = BAD;
                break;
              }
              state.mode = LEN_;
              if (flush === Z_TREES) {
                break inf_leave;
              }
            /* falls through */
            case LEN_:
              state.mode = LEN;
            /* falls through */
            case LEN:
              if (have >= 6 && left >= 258) {
                strm.next_out = put;
                strm.avail_out = left;
                strm.next_in = next;
                strm.avail_in = have;
                state.hold = hold;
                state.bits = bits;
                inflate_fast(strm, _out);
                put = strm.next_out;
                output = strm.output;
                left = strm.avail_out;
                next = strm.next_in;
                input = strm.input;
                have = strm.avail_in;
                hold = state.hold;
                bits = state.bits;
                if (state.mode === TYPE) {
                  state.back = -1;
                }
                break;
              }
              state.back = 0;
              for (; ; ) {
                here = state.lencode[hold & (1 << state.lenbits) - 1];
                here_bits = here >>> 24;
                here_op = here >>> 16 & 255;
                here_val = here & 65535;
                if (here_bits <= bits) {
                  break;
                }
                if (have === 0) {
                  break inf_leave;
                }
                have--;
                hold += input[next++] << bits;
                bits += 8;
              }
              if (here_op && (here_op & 240) === 0) {
                last_bits = here_bits;
                last_op = here_op;
                last_val = here_val;
                for (; ; ) {
                  here = state.lencode[last_val + ((hold & (1 << last_bits + last_op) - 1) >> last_bits)];
                  here_bits = here >>> 24;
                  here_op = here >>> 16 & 255;
                  here_val = here & 65535;
                  if (last_bits + here_bits <= bits) {
                    break;
                  }
                  if (have === 0) {
                    break inf_leave;
                  }
                  have--;
                  hold += input[next++] << bits;
                  bits += 8;
                }
                hold >>>= last_bits;
                bits -= last_bits;
                state.back += last_bits;
              }
              hold >>>= here_bits;
              bits -= here_bits;
              state.back += here_bits;
              state.length = here_val;
              if (here_op === 0) {
                state.mode = LIT;
                break;
              }
              if (here_op & 32) {
                state.back = -1;
                state.mode = TYPE;
                break;
              }
              if (here_op & 64) {
                strm.msg = "invalid literal/length code";
                state.mode = BAD;
                break;
              }
              state.extra = here_op & 15;
              state.mode = LENEXT;
            /* falls through */
            case LENEXT:
              if (state.extra) {
                n = state.extra;
                while (bits < n) {
                  if (have === 0) {
                    break inf_leave;
                  }
                  have--;
                  hold += input[next++] << bits;
                  bits += 8;
                }
                state.length += hold & (1 << state.extra) - 1;
                hold >>>= state.extra;
                bits -= state.extra;
                state.back += state.extra;
              }
              state.was = state.length;
              state.mode = DIST;
            /* falls through */
            case DIST:
              for (; ; ) {
                here = state.distcode[hold & (1 << state.distbits) - 1];
                here_bits = here >>> 24;
                here_op = here >>> 16 & 255;
                here_val = here & 65535;
                if (here_bits <= bits) {
                  break;
                }
                if (have === 0) {
                  break inf_leave;
                }
                have--;
                hold += input[next++] << bits;
                bits += 8;
              }
              if ((here_op & 240) === 0) {
                last_bits = here_bits;
                last_op = here_op;
                last_val = here_val;
                for (; ; ) {
                  here = state.distcode[last_val + ((hold & (1 << last_bits + last_op) - 1) >> last_bits)];
                  here_bits = here >>> 24;
                  here_op = here >>> 16 & 255;
                  here_val = here & 65535;
                  if (last_bits + here_bits <= bits) {
                    break;
                  }
                  if (have === 0) {
                    break inf_leave;
                  }
                  have--;
                  hold += input[next++] << bits;
                  bits += 8;
                }
                hold >>>= last_bits;
                bits -= last_bits;
                state.back += last_bits;
              }
              hold >>>= here_bits;
              bits -= here_bits;
              state.back += here_bits;
              if (here_op & 64) {
                strm.msg = "invalid distance code";
                state.mode = BAD;
                break;
              }
              state.offset = here_val;
              state.extra = here_op & 15;
              state.mode = DISTEXT;
            /* falls through */
            case DISTEXT:
              if (state.extra) {
                n = state.extra;
                while (bits < n) {
                  if (have === 0) {
                    break inf_leave;
                  }
                  have--;
                  hold += input[next++] << bits;
                  bits += 8;
                }
                state.offset += hold & (1 << state.extra) - 1;
                hold >>>= state.extra;
                bits -= state.extra;
                state.back += state.extra;
              }
              if (state.offset > state.dmax) {
                strm.msg = "invalid distance too far back";
                state.mode = BAD;
                break;
              }
              state.mode = MATCH;
            /* falls through */
            case MATCH:
              if (left === 0) {
                break inf_leave;
              }
              copy = _out - left;
              if (state.offset > copy) {
                copy = state.offset - copy;
                if (copy > state.whave) {
                  if (state.sane) {
                    strm.msg = "invalid distance too far back";
                    state.mode = BAD;
                    break;
                  }
                }
                if (copy > state.wnext) {
                  copy -= state.wnext;
                  from = state.wsize - copy;
                } else {
                  from = state.wnext - copy;
                }
                if (copy > state.length) {
                  copy = state.length;
                }
                from_source = state.window;
              } else {
                from_source = output;
                from = put - state.offset;
                copy = state.length;
              }
              if (copy > left) {
                copy = left;
              }
              left -= copy;
              state.length -= copy;
              do {
                output[put++] = from_source[from++];
              } while (--copy);
              if (state.length === 0) {
                state.mode = LEN;
              }
              break;
            case LIT:
              if (left === 0) {
                break inf_leave;
              }
              output[put++] = state.length;
              left--;
              state.mode = LEN;
              break;
            case CHECK:
              if (state.wrap) {
                while (bits < 32) {
                  if (have === 0) {
                    break inf_leave;
                  }
                  have--;
                  hold |= input[next++] << bits;
                  bits += 8;
                }
                _out -= left;
                strm.total_out += _out;
                state.total += _out;
                if (state.wrap & 4 && _out) {
                  strm.adler = state.check = /*UPDATE_CHECK(state.check, put - _out, _out);*/
                  state.flags ? crc32(state.check, output, _out, put - _out) : adler32(state.check, output, _out, put - _out);
                }
                _out = left;
                if (state.wrap & 4 && (state.flags ? hold : zswap32(hold)) !== state.check) {
                  strm.msg = "incorrect data check";
                  state.mode = BAD;
                  break;
                }
                hold = 0;
                bits = 0;
              }
              state.mode = LENGTH;
            /* falls through */
            case LENGTH:
              if (state.wrap && state.flags) {
                while (bits < 32) {
                  if (have === 0) {
                    break inf_leave;
                  }
                  have--;
                  hold += input[next++] << bits;
                  bits += 8;
                }
                if (state.wrap & 4 && hold !== (state.total & 4294967295)) {
                  strm.msg = "incorrect length check";
                  state.mode = BAD;
                  break;
                }
                hold = 0;
                bits = 0;
              }
              state.mode = DONE;
            /* falls through */
            case DONE:
              ret = Z_STREAM_END;
              break inf_leave;
            case BAD:
              ret = Z_DATA_ERROR;
              break inf_leave;
            case MEM:
              return Z_MEM_ERROR;
            case SYNC:
            /* falls through */
            default:
              return Z_STREAM_ERROR;
          }
        }
      strm.next_out = put;
      strm.avail_out = left;
      strm.next_in = next;
      strm.avail_in = have;
      state.hold = hold;
      state.bits = bits;
      if (state.wsize || _out !== strm.avail_out && state.mode < BAD && (state.mode < CHECK || flush !== Z_FINISH)) {
        if (updatewindow(strm, strm.output, strm.next_out, _out - strm.avail_out)) {
          state.mode = MEM;
          return Z_MEM_ERROR;
        }
      }
      _in -= strm.avail_in;
      _out -= strm.avail_out;
      strm.total_in += _in;
      strm.total_out += _out;
      state.total += _out;
      if (state.wrap & 4 && _out) {
        strm.adler = state.check = /*UPDATE_CHECK(state.check, strm.next_out - _out, _out);*/
        state.flags ? crc32(state.check, output, _out, strm.next_out - _out) : adler32(state.check, output, _out, strm.next_out - _out);
      }
      strm.data_type = state.bits + (state.last ? 64 : 0) + (state.mode === TYPE ? 128 : 0) + (state.mode === LEN_ || state.mode === COPY_ ? 256 : 0);
      if ((_in === 0 && _out === 0 || flush === Z_FINISH) && ret === Z_OK) {
        ret = Z_BUF_ERROR;
      }
      return ret;
    };
    var inflateEnd = (strm) => {
      if (inflateStateCheck(strm)) {
        return Z_STREAM_ERROR;
      }
      let state = strm.state;
      if (state.window) {
        state.window = null;
      }
      strm.state = null;
      return Z_OK;
    };
    var inflateGetHeader = (strm, head) => {
      if (inflateStateCheck(strm)) {
        return Z_STREAM_ERROR;
      }
      const state = strm.state;
      if ((state.wrap & 2) === 0) {
        return Z_STREAM_ERROR;
      }
      state.head = head;
      head.done = false;
      return Z_OK;
    };
    var inflateSetDictionary = (strm, dictionary) => {
      const dictLength = dictionary.length;
      let state;
      let dictid;
      let ret;
      if (inflateStateCheck(strm)) {
        return Z_STREAM_ERROR;
      }
      state = strm.state;
      if (state.wrap !== 0 && state.mode !== DICT) {
        return Z_STREAM_ERROR;
      }
      if (state.mode === DICT) {
        dictid = 1;
        dictid = adler32(dictid, dictionary, dictLength, 0);
        if (dictid !== state.check) {
          return Z_DATA_ERROR;
        }
      }
      ret = updatewindow(strm, dictionary, dictLength, dictLength);
      if (ret) {
        state.mode = MEM;
        return Z_MEM_ERROR;
      }
      state.havedict = 1;
      return Z_OK;
    };
    module2.exports.inflateReset = inflateReset;
    module2.exports.inflateReset2 = inflateReset2;
    module2.exports.inflateResetKeep = inflateResetKeep;
    module2.exports.inflateInit = inflateInit;
    module2.exports.inflateInit2 = inflateInit2;
    module2.exports.inflate = inflate;
    module2.exports.inflateEnd = inflateEnd;
    module2.exports.inflateGetHeader = inflateGetHeader;
    module2.exports.inflateSetDictionary = inflateSetDictionary;
    module2.exports.inflateInfo = "pako inflate (from Nodeca project)";
  }
});

// node_modules/@etothepii/satisfactory-file-parser/node_modules/pako/lib/zlib/gzheader.js
var require_gzheader = __commonJS({
  "node_modules/@etothepii/satisfactory-file-parser/node_modules/pako/lib/zlib/gzheader.js"(exports2, module2) {
    "use strict";
    function GZheader() {
      this.text = 0;
      this.time = 0;
      this.xflags = 0;
      this.os = 0;
      this.extra = null;
      this.extra_len = 0;
      this.name = "";
      this.comment = "";
      this.hcrc = 0;
      this.done = false;
    }
    module2.exports = GZheader;
  }
});

// node_modules/@etothepii/satisfactory-file-parser/node_modules/pako/lib/inflate.js
var require_inflate2 = __commonJS({
  "node_modules/@etothepii/satisfactory-file-parser/node_modules/pako/lib/inflate.js"(exports2, module2) {
    "use strict";
    var zlib_inflate = require_inflate();
    var utils = require_common();
    var strings = require_strings();
    var msg = require_messages();
    var ZStream = require_zstream();
    var GZheader = require_gzheader();
    var toString = Object.prototype.toString;
    var {
      Z_NO_FLUSH,
      Z_FINISH,
      Z_OK,
      Z_STREAM_END,
      Z_NEED_DICT,
      Z_STREAM_ERROR,
      Z_DATA_ERROR,
      Z_MEM_ERROR,
      Z_BUF_ERROR
    } = require_constants();
    var defaultOptions = {
      chunkSize: 1024 * 64,
      windowBits: 15,
      to: ""
    };
    function Inflate(options) {
      this.options = utils.assign({}, defaultOptions, options || {});
      const opt = this.options;
      if (opt.raw && opt.windowBits >= 0 && opt.windowBits < 16) {
        opt.windowBits = -opt.windowBits;
        if (opt.windowBits === 0) {
          opt.windowBits = -15;
        }
      }
      if (opt.windowBits >= 0 && opt.windowBits < 16 && !(options && options.windowBits)) {
        opt.windowBits += 32;
      }
      if (opt.windowBits > 15 && opt.windowBits < 48) {
        if ((opt.windowBits & 15) === 0) {
          opt.windowBits |= 15;
        }
      }
      this.err = 0;
      this.msg = "";
      this.ended = false;
      this.chunks = [];
      this.strm = new ZStream();
      this.strm.avail_out = 0;
      let status = zlib_inflate.inflateInit2(
        this.strm,
        opt.windowBits
      );
      if (status !== Z_OK) {
        throw new Error(msg[status]);
      }
      this.header = new GZheader();
      zlib_inflate.inflateGetHeader(this.strm, this.header);
      if (opt.dictionary) {
        if (typeof opt.dictionary === "string") {
          opt.dictionary = strings.string2buf(opt.dictionary);
        } else if (toString.call(opt.dictionary) === "[object ArrayBuffer]") {
          opt.dictionary = new Uint8Array(opt.dictionary);
        }
        if (opt.raw) {
          status = zlib_inflate.inflateSetDictionary(this.strm, opt.dictionary);
          if (status !== Z_OK) {
            throw new Error(msg[status]);
          }
        }
      }
    }
    Inflate.prototype.push = function(data, flush_mode) {
      const strm = this.strm;
      const chunkSize = this.options.chunkSize;
      const dictionary = this.options.dictionary;
      let status, _flush_mode, last_avail_out;
      if (this.ended) return false;
      if (flush_mode === ~~flush_mode) _flush_mode = flush_mode;
      else _flush_mode = flush_mode === true ? Z_FINISH : Z_NO_FLUSH;
      if (toString.call(data) === "[object ArrayBuffer]") {
        strm.input = new Uint8Array(data);
      } else {
        strm.input = data;
      }
      strm.next_in = 0;
      strm.avail_in = strm.input.length;
      for (; ; ) {
        if (strm.avail_out === 0) {
          strm.output = new Uint8Array(chunkSize);
          strm.next_out = 0;
          strm.avail_out = chunkSize;
        }
        status = zlib_inflate.inflate(strm, _flush_mode);
        if (status === Z_NEED_DICT && dictionary) {
          status = zlib_inflate.inflateSetDictionary(strm, dictionary);
          if (status === Z_OK) {
            status = zlib_inflate.inflate(strm, _flush_mode);
          } else if (status === Z_DATA_ERROR) {
            status = Z_NEED_DICT;
          }
        }
        while (strm.avail_in > 0 && status === Z_STREAM_END && strm.state.wrap & 2 && strm.state.flags !== 0 && strm.input[strm.next_in] !== 0) {
          zlib_inflate.inflateReset(strm);
          status = zlib_inflate.inflate(strm, _flush_mode);
        }
        switch (status) {
          case Z_STREAM_ERROR:
          case Z_DATA_ERROR:
          case Z_NEED_DICT:
          case Z_MEM_ERROR:
            this.onEnd(status);
            this.ended = true;
            return false;
        }
        last_avail_out = strm.avail_out;
        if (strm.next_out) {
          if (strm.avail_out === 0 || status === Z_STREAM_END || _flush_mode > 0) {
            if (this.options.to === "string") {
              let next_out_utf8 = strings.utf8border(strm.output, strm.next_out);
              let tail = strm.next_out - next_out_utf8;
              let utf8str = strings.buf2string(strm.output, next_out_utf8);
              strm.next_out = tail;
              strm.avail_out = chunkSize - tail;
              if (tail) strm.output.set(strm.output.subarray(next_out_utf8, next_out_utf8 + tail), 0);
              this.onData(utf8str);
            } else {
              this.onData(strm.output.length === strm.next_out ? strm.output : strm.output.subarray(0, strm.next_out));
              strm.avail_out = 0;
              strm.next_out = 0;
            }
          }
        }
        if ((status === Z_OK || status === Z_BUF_ERROR) && last_avail_out === 0) continue;
        if (status === Z_STREAM_END) {
          status = zlib_inflate.inflateEnd(this.strm);
          this.onEnd(status);
          this.ended = true;
          return true;
        }
        if (strm.avail_in === 0) {
          if (_flush_mode === Z_FINISH) {
            status = zlib_inflate.inflateEnd(this.strm);
            this.onEnd(status === Z_OK ? Z_BUF_ERROR : status);
            this.ended = true;
            return false;
          }
          break;
        }
      }
      return true;
    };
    Inflate.prototype.onData = function(chunk) {
      this.chunks.push(chunk);
    };
    Inflate.prototype.onEnd = function(status) {
      if (status === Z_OK) {
        if (this.options.to === "string") {
          this.result = this.chunks.join("");
        } else {
          this.result = utils.flattenChunks(this.chunks);
        }
      }
      this.chunks = [];
      this.err = status;
      this.msg = this.strm.msg;
    };
    function inflate(input, options) {
      const inflator = new Inflate(options);
      inflator.push(input, true);
      if (inflator.err) throw inflator.msg || msg[inflator.err];
      return inflator.result;
    }
    function inflateRaw(input, options) {
      options = options || {};
      options.raw = true;
      return inflate(input, options);
    }
    module2.exports.Inflate = Inflate;
    module2.exports.inflate = inflate;
    module2.exports.inflateRaw = inflateRaw;
    module2.exports.ungzip = inflate;
    module2.exports.constants = require_constants();
  }
});

// node_modules/@etothepii/satisfactory-file-parser/node_modules/pako/index.js
var require_pako = __commonJS({
  "node_modules/@etothepii/satisfactory-file-parser/node_modules/pako/index.js"(exports2, module2) {
    "use strict";
    var { Deflate, deflate, deflateRaw, gzip } = require_deflate2();
    var { Inflate, inflate, inflateRaw, ungzip } = require_inflate2();
    var constants = require_constants();
    module2.exports.Deflate = Deflate;
    module2.exports.deflate = deflate;
    module2.exports.deflateRaw = deflateRaw;
    module2.exports.gzip = gzip;
    module2.exports.Inflate = Inflate;
    module2.exports.inflate = inflate;
    module2.exports.inflateRaw = inflateRaw;
    module2.exports.ungzip = ungzip;
    module2.exports.constants = constants;
  }
});

// node_modules/@etothepii/satisfactory-file-parser/build/parser/satisfactory/save/save-body-chunks.js
var require_save_body_chunks = __commonJS({
  "node_modules/@etothepii/satisfactory-file-parser/build/parser/satisfactory/save/save-body-chunks.js"(exports2) {
    "use strict";
    var __importDefault = exports2 && exports2.__importDefault || function(mod) {
      return mod && mod.__esModule ? mod : { "default": mod };
    };
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.SaveBodyChunks = exports2.CompressionAlgorithmCode = void 0;
    var pako_1 = __importDefault(require_pako());
    var alignment_enum_1 = require_alignment_enum();
    var parser_error_1 = require_parser_error();
    var CompressionAlgorithmCode;
    (function(CompressionAlgorithmCode2) {
      CompressionAlgorithmCode2[CompressionAlgorithmCode2["ZLIB"] = 3] = "ZLIB";
    })(CompressionAlgorithmCode || (exports2.CompressionAlgorithmCode = CompressionAlgorithmCode = {}));
    var SaveBodyChunks;
    (function(SaveBodyChunks2) {
      SaveBodyChunks2.HEADER_V1 = 0;
      SaveBodyChunks2.HEADER_V2 = 572662306;
      SaveBodyChunks2.DecompressChunks = (fileBuffer, alignment = alignment_enum_1.Alignment.LITTLE_ENDIAN) => {
        var array = new DataView(fileBuffer);
        let currentByte = 0;
        let maxUncompressedChunkContentSize = 0;
        let packageFileTag = 0;
        let chunkHeaderSize = 0;
        let chunkHeaderVersion = SaveBodyChunks2.HEADER_V2;
        let compressionAlgorithm = CompressionAlgorithmCode.ZLIB;
        let currentChunks = [];
        do {
          if (currentChunks.length === 0) {
            packageFileTag = array.getUint32(currentByte, alignment === alignment_enum_1.Alignment.LITTLE_ENDIAN);
            chunkHeaderVersion = array.getUint32(currentByte + 4, alignment === alignment_enum_1.Alignment.LITTLE_ENDIAN);
            chunkHeaderSize = chunkHeaderVersion === SaveBodyChunks2.HEADER_V1 ? 48 : 49;
            maxUncompressedChunkContentSize = array.getInt32(currentByte + 8, alignment === alignment_enum_1.Alignment.LITTLE_ENDIAN);
            if (chunkHeaderVersion === SaveBodyChunks2.HEADER_V2) {
              compressionAlgorithm = array.getUint8(currentByte + 16);
            }
          }
          const chunkUncompressedLength = array.getInt32(currentByte + (chunkHeaderVersion === SaveBodyChunks2.HEADER_V1 ? 24 : 25), alignment === alignment_enum_1.Alignment.LITTLE_ENDIAN);
          const chunkCompressedLength = array.getInt32(currentByte + (chunkHeaderVersion === SaveBodyChunks2.HEADER_V1 ? 32 : 33), alignment === alignment_enum_1.Alignment.LITTLE_ENDIAN);
          currentByte += chunkHeaderSize;
          try {
            let currentInflatedChunk = null;
            currentInflatedChunk = pako_1.default.inflate(new Uint8Array(fileBuffer.slice(currentByte, currentByte + chunkCompressedLength)));
            currentChunks.push(currentInflatedChunk);
            currentByte += chunkCompressedLength;
            fileBuffer = fileBuffer.slice(currentByte);
            array = new DataView(fileBuffer);
            currentByte = 0;
          } catch (err) {
            throw new parser_error_1.ParserError("ParserError", "An error occurred while calling pako inflate." + err);
          }
        } while (currentByte < fileBuffer.byteLength);
        let newChunkLength = currentChunks.map((cc) => cc.length).reduce((prev, cur) => prev + cur);
        const bigWholeChunk = new Uint8Array(newChunkLength);
        let currentLength = 0;
        for (let i = 0; i < currentChunks.length; i++) {
          bigWholeChunk.set(currentChunks[i], currentLength);
          currentLength += currentChunks[i].length;
        }
        return {
          uncompressedData: bigWholeChunk,
          compressionInfo: {
            chunkHeaderVersion,
            packageFileTag,
            maxUncompressedChunkContentSize,
            compressionAlgorithm
          }
        };
      };
      SaveBodyChunks2.CompressDataIntoChunks = (bufferArray, compressionInfo, blueprintOrSave, onBinaryBeforeCompressing, onChunk, alignment = alignment_enum_1.Alignment.LITTLE_ENDIAN) => {
        const totalUncompressedSize = bufferArray.byteLength;
        const chunkHeaderSize = compressionInfo.chunkHeaderVersion === SaveBodyChunks2.HEADER_V1 ? 48 : 49;
        const saveBody = new Uint8Array(bufferArray.byteLength + 4);
        saveBody.set(new Uint8Array(bufferArray), 4);
        const miniView = new DataView(saveBody.buffer);
        miniView.setInt32(0, totalUncompressedSize - (blueprintOrSave === "save" ? 4 : 0), alignment === alignment_enum_1.Alignment.LITTLE_ENDIAN);
        onBinaryBeforeCompressing(saveBody.buffer);
        let handledByte = 0;
        const chunkSummary = [];
        while (handledByte < saveBody.byteLength) {
          const uncompressedContentSize = Math.min(compressionInfo.maxUncompressedChunkContentSize, saveBody.byteLength - handledByte);
          const uncompressedChunk = saveBody.buffer.slice(handledByte, handledByte + uncompressedContentSize);
          let compressedChunk = new Uint8Array(0);
          try {
            compressedChunk = pako_1.default.deflate(uncompressedChunk);
          } catch (err) {
            throw new parser_error_1.CompressionLibraryError("Could not compress save data. " + err);
          }
          const chunk = new Uint8Array(chunkHeaderSize + compressedChunk.byteLength);
          chunk.set(compressedChunk, chunkHeaderSize);
          const view = new DataView(chunk.buffer);
          view.setInt32(0, compressionInfo.packageFileTag, alignment === alignment_enum_1.Alignment.LITTLE_ENDIAN);
          view.setInt32(4, compressionInfo.chunkHeaderVersion, alignment === alignment_enum_1.Alignment.LITTLE_ENDIAN);
          view.setInt32(8, compressionInfo.maxUncompressedChunkContentSize, alignment === alignment_enum_1.Alignment.LITTLE_ENDIAN);
          view.setInt32(12, 0, alignment === alignment_enum_1.Alignment.LITTLE_ENDIAN);
          if (compressionInfo.chunkHeaderVersion === SaveBodyChunks2.HEADER_V2) {
            view.setUint8(16, CompressionAlgorithmCode.ZLIB);
          }
          view.setInt32(compressionInfo.chunkHeaderVersion === SaveBodyChunks2.HEADER_V1 ? 16 : 17, compressedChunk.byteLength, alignment === alignment_enum_1.Alignment.LITTLE_ENDIAN);
          view.setInt32(compressionInfo.chunkHeaderVersion === SaveBodyChunks2.HEADER_V1 ? 20 : 21, 0, alignment === alignment_enum_1.Alignment.LITTLE_ENDIAN);
          view.setInt32(compressionInfo.chunkHeaderVersion === SaveBodyChunks2.HEADER_V1 ? 24 : 25, uncompressedContentSize, alignment === alignment_enum_1.Alignment.LITTLE_ENDIAN);
          view.setInt32(compressionInfo.chunkHeaderVersion === SaveBodyChunks2.HEADER_V1 ? 28 : 29, 0, alignment === alignment_enum_1.Alignment.LITTLE_ENDIAN);
          view.setInt32(compressionInfo.chunkHeaderVersion === SaveBodyChunks2.HEADER_V1 ? 32 : 33, compressedChunk.byteLength, alignment === alignment_enum_1.Alignment.LITTLE_ENDIAN);
          view.setInt32(compressionInfo.chunkHeaderVersion === SaveBodyChunks2.HEADER_V1 ? 36 : 37, 0, alignment === alignment_enum_1.Alignment.LITTLE_ENDIAN);
          view.setInt32(compressionInfo.chunkHeaderVersion === SaveBodyChunks2.HEADER_V1 ? 40 : 41, uncompressedContentSize, alignment === alignment_enum_1.Alignment.LITTLE_ENDIAN);
          view.setInt32(compressionInfo.chunkHeaderVersion === SaveBodyChunks2.HEADER_V1 ? 44 : 45, 0, alignment === alignment_enum_1.Alignment.LITTLE_ENDIAN);
          onChunk(chunk);
          chunkSummary.push({
            uncompressedSize: uncompressedContentSize + chunkHeaderSize,
            compressedSize: compressedChunk.byteLength + chunkHeaderSize
          });
          handledByte += uncompressedContentSize;
        }
        return chunkSummary;
      };
    })(SaveBodyChunks || (exports2.SaveBodyChunks = SaveBodyChunks = {}));
  }
});

// node_modules/@etothepii/satisfactory-file-parser/build/parser/satisfactory/types/structs/GUIDInfo.js
var require_GUIDInfo = __commonJS({
  "node_modules/@etothepii/satisfactory-file-parser/build/parser/satisfactory/types/structs/GUIDInfo.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.OptionalGUID = void 0;
    var GUID_1 = require_GUID();
    var OptionalGUID;
    (function(OptionalGUID2) {
      OptionalGUID2.read = (reader) => {
        if (reader.readByte() === 1) {
          return GUID_1.GUID.read(reader);
        } else {
          return void 0;
        }
      };
      OptionalGUID2.write = (writer, guid) => {
        if (guid === void 0) {
          writer.writeByte(0);
          return;
        } else {
          writer.writeByte(1);
          GUID_1.GUID.write(writer, guid);
        }
      };
    })(OptionalGUID || (exports2.OptionalGUID = OptionalGUID = {}));
  }
});

// node_modules/@etothepii/satisfactory-file-parser/build/parser/satisfactory/types/structs/binary/FPropertyTagNode.js
var require_FPropertyTagNode = __commonJS({
  "node_modules/@etothepii/satisfactory-file-parser/build/parser/satisfactory/types/structs/binary/FPropertyTagNode.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.FPropertyTagNode = void 0;
    var FPropertyTagNode;
    (function(FPropertyTagNode2) {
      function read(reader) {
        const name2 = reader.readString();
        const count = reader.readInt32();
        const children = new Array(count).fill("0").map(() => FPropertyTagNode2.read(reader));
        return {
          name: name2,
          children
        };
      }
      FPropertyTagNode2.read = read;
      function write(writer, node) {
        writer.writeString(node.name);
        writer.writeInt32(node.children.length);
        for (const child of node.children) {
          FPropertyTagNode2.write(writer, child);
        }
      }
      FPropertyTagNode2.write = write;
    })(FPropertyTagNode || (exports2.FPropertyTagNode = FPropertyTagNode = {}));
  }
});

// node_modules/@etothepii/satisfactory-file-parser/build/parser/satisfactory/types/structs/binary/FPropertyTag.js
var require_FPropertyTag = __commonJS({
  "node_modules/@etothepii/satisfactory-file-parser/build/parser/satisfactory/types/structs/binary/FPropertyTag.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.FPropertyTag = void 0;
    var EUnrealEngineObjectUE5Version_1 = require_EUnrealEngineObjectUE5Version();
    var save_custom_version_1 = require_save_custom_version();
    var GUIDInfo_1 = require_GUIDInfo();
    var FPropertyTagNode_1 = require_FPropertyTagNode();
    var GUID_1 = require_GUID();
    var FPropertyTag;
    (function(FPropertyTag2) {
      function IsCompletePropertyTagType(readerOrWriter) {
        return readerOrWriter.context.saveVersion.object >= save_custom_version_1.SaveCustomVersion.SerializeDataPackageVersionAndCustomVersions && readerOrWriter.context.packageFileVersionUE5.object >= EUnrealEngineObjectUE5Version_1.EUnrealEngineObjectUE5Version.PROPERTY_TAG_COMPLETE_TYPE_NAME;
      }
      FPropertyTag2.IsCompletePropertyTagType = IsCompletePropertyTagType;
      function read(reader) {
        const tag = {
          propertyName: reader.readString(),
          binarySize: 0,
          propertyTagType: { name: "", children: [] }
        };
        if (tag.propertyName === "None") {
          return tag;
        }
        if (IsCompletePropertyTagType(reader)) {
          tag.propertyTagType = FPropertyTagNode_1.FPropertyTagNode.read(reader);
          tag.binarySize = reader.readInt32();
          tag.flags = reader.readUint8();
          if (tag.flags & 1) {
            tag.index = reader.readInt32();
          }
          if (tag.flags & 2) {
            tag.propertyGuid = GUID_1.GUID.read(reader);
          }
        } else {
          tag.propertyType = reader.readString();
          tag.binarySize = reader.readInt32();
          tag.index = reader.readInt32();
          if (tag.propertyType === "ArrayProperty") {
            tag.subtype = reader.readString();
          } else if (tag.propertyType === "StructProperty") {
            tag.subtype = reader.readString();
            tag.structGuid = GUID_1.GUID.read(reader);
          } else if (tag.propertyType === "SetProperty") {
            tag.subtype = reader.readString();
          } else if (tag.propertyType === "BoolProperty") {
            tag.boolValue = reader.readInt8() > 0;
          } else if (tag.propertyType === "ByteProperty") {
            tag.byteValueEnumName = reader.readString();
          } else if (tag.propertyType === "EnumProperty") {
            tag.enumValueEnumName = reader.readString();
          } else if (tag.propertyType === "MapProperty") {
            tag.mapKeyType = reader.readString();
            tag.mapValueType = reader.readString();
          }
          tag.propertyGuid = GUIDInfo_1.OptionalGUID.read(reader);
          tag.propertyTagType = {
            name: tag.propertyType,
            children: []
          };
          if (tag.subtype !== void 0) {
            tag.propertyTagType.children.push({
              name: tag.subtype,
              children: []
            });
          } else if (tag.mapKeyType !== void 0 && tag.mapValueType !== void 0) {
            tag.propertyTagType.children.push({
              name: tag.mapKeyType,
              children: []
            }, {
              name: tag.mapValueType,
              children: []
            });
          }
        }
        return tag;
      }
      FPropertyTag2.read = read;
      function write(writer, tag) {
        writer.writeString(tag.propertyName);
        if (IsCompletePropertyTagType(writer)) {
          FPropertyTagNode_1.FPropertyTagNode.write(writer, tag.propertyTagType);
          writer.writeInt32(tag.binarySize);
          writer.writeUint8(tag.flags ?? 0);
          if (tag.flags & 1) {
            writer.writeInt32(tag.index);
          }
          if (tag.flags & 2) {
            GUID_1.GUID.write(writer, tag.propertyGuid);
          }
        } else {
          writer.writeString(tag.propertyType);
          writer.writeInt32(tag.binarySize);
          writer.writeInt32(tag.index ?? 0);
          if (tag.propertyType === "ArrayProperty") {
            writer.writeString(tag.subtype);
          } else if (tag.propertyType === "StructProperty") {
            writer.writeString(tag.subtype);
            GUID_1.GUID.write(writer, tag.structGuid);
          } else if (tag.propertyType === "SetProperty") {
            writer.writeString(tag.subtype);
          } else if (tag.propertyType === "BoolProperty") {
            writer.writeInt8(tag.boolValue ? 1 : 0);
          } else if (tag.propertyType === "ByteProperty") {
            writer.writeString(tag.byteValueEnumName);
          } else if (tag.propertyType === "EnumProperty") {
            writer.writeString(tag.enumValueEnumName);
          } else if (tag.propertyType === "MapProperty") {
            writer.writeString(tag.mapKeyType);
            writer.writeString(tag.mapValueType);
          }
          GUIDInfo_1.OptionalGUID.write(writer, tag.propertyGuid);
        }
      }
      FPropertyTag2.write = write;
      function writeFromProperty(writer, property) {
        writer.writeString(property.name);
        let binarySizeLocation = writer.getBufferPosition();
        if (IsCompletePropertyTagType(writer)) {
          FPropertyTagNode_1.FPropertyTagNode.write(writer, property.propertyTagType);
          binarySizeLocation = writer.getBufferPosition();
          writer.writeInt32(0);
          writer.writeUint8(property.flags ?? 0);
          if (property.flags & 1) {
            writer.writeInt32(property.index);
          }
          if (property.flags & 2) {
            GUID_1.GUID.write(writer, property.propertyGuid);
          }
        } else {
          writer.writeString(property.propertyTagType.name);
          binarySizeLocation = writer.getBufferPosition();
          writer.writeInt32(0);
          writer.writeInt32(property.index ?? 0);
          if (property.propertyTagType.name === "ArrayProperty") {
            writer.writeString(property.propertyTagType.children[0].name);
          } else if (property.propertyTagType.name === "StructProperty") {
            writer.writeString(property.propertyTagType.children[0].name);
            GUID_1.GUID.write(writer, property.structGuid ?? [0, 0, 0, 0]);
          } else if (property.propertyTagType.name === "SetProperty") {
            writer.writeString(property.propertyTagType.children[0].name);
          } else if (property.propertyTagType.name === "BoolProperty") {
            writer.writeInt8(property.value ? 1 : 0);
          } else if (property.propertyTagType.name === "ByteProperty") {
            writer.writeString(property.value.type);
          } else if (property.propertyTagType.name === "EnumProperty") {
            writer.writeString(property.value.name);
          } else if (property.propertyTagType.name === "MapProperty") {
            writer.writeString(property.propertyTagType.children[0].name);
            writer.writeString(property.propertyTagType.children[1].name);
          }
          GUIDInfo_1.OptionalGUID.write(writer, property.propertyGuid);
        }
        return {
          binarySizeLocation
        };
      }
      FPropertyTag2.writeFromProperty = writeFromProperty;
    })(FPropertyTag || (exports2.FPropertyTag = FPropertyTag = {}));
  }
});

// node_modules/@etothepii/satisfactory-file-parser/build/parser/satisfactory/types/property/generic/AbstractBaseProperty.js
var require_AbstractBaseProperty = __commonJS({
  "node_modules/@etothepii/satisfactory-file-parser/build/parser/satisfactory/types/property/generic/AbstractBaseProperty.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.AbstractBaseProperty = void 0;
    var AbstractBaseProperty;
    (function(AbstractBaseProperty2) {
      function CreateFromTag(tag) {
        return {
          type: tag.propertyTagType.name,
          name: tag.propertyName,
          propertyTagType: tag.propertyTagType,
          ...tag.index && tag.index !== 0 && { index: tag.index },
          ...tag.propertyGuid !== void 0 && tag.propertyGuid.some((number) => number !== 0) && { propertyGuid: tag.propertyGuid },
          ...tag.structGuid !== void 0 && tag.structGuid.some((number) => number !== 0) && { structGuid: tag.structGuid },
          ...tag.flags !== void 0 && tag.flags !== 0 && { flags: tag.flags }
        };
      }
      AbstractBaseProperty2.CreateFromTag = CreateFromTag;
    })(AbstractBaseProperty || (exports2.AbstractBaseProperty = AbstractBaseProperty = {}));
  }
});

// node_modules/@etothepii/satisfactory-file-parser/build/parser/satisfactory/types/property/generic/BoolProperty.js
var require_BoolProperty = __commonJS({
  "node_modules/@etothepii/satisfactory-file-parser/build/parser/satisfactory/types/property/generic/BoolProperty.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.BoolProperty = exports2.isBoolProperty = void 0;
    var FPropertyTag_1 = require_FPropertyTag();
    var isBoolProperty = (property) => property !== null && !Array.isArray(property) && property.propertyTagType?.name === "BoolProperty";
    exports2.isBoolProperty = isBoolProperty;
    var BoolProperty;
    (function(BoolProperty2) {
      function Parse(reader, property, tag) {
        if (FPropertyTag_1.FPropertyTag.IsCompletePropertyTagType(reader)) {
          property.value = (tag.flags & 16) === 1;
        } else {
          property.value = tag.boolValue;
        }
      }
      BoolProperty2.Parse = Parse;
      function ReadValue(reader) {
        return reader.readByte() > 0;
      }
      BoolProperty2.ReadValue = ReadValue;
      function Serialize(writer, property) {
      }
      BoolProperty2.Serialize = Serialize;
      function SerializeValue(writer, value) {
        writer.writeByte(value ? 1 : 0);
      }
      BoolProperty2.SerializeValue = SerializeValue;
    })(BoolProperty || (exports2.BoolProperty = BoolProperty = {}));
  }
});

// node_modules/@etothepii/satisfactory-file-parser/build/parser/satisfactory/types/property/generic/ByteProperty.js
var require_ByteProperty = __commonJS({
  "node_modules/@etothepii/satisfactory-file-parser/build/parser/satisfactory/types/property/generic/ByteProperty.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.ByteProperty = exports2.isByteProperty = void 0;
    var FPropertyTag_1 = require_FPropertyTag();
    var isByteProperty = (property) => property !== null && !Array.isArray(property) && property.propertyTagType?.name === "ByteProperty";
    exports2.isByteProperty = isByteProperty;
    var ByteProperty;
    (function(ByteProperty2) {
      function Parse(reader, property, tag) {
        if (FPropertyTag_1.FPropertyTag.IsCompletePropertyTagType(reader)) {
          if (tag.propertyTagType.children.length === 0) {
            property.value = {
              type: tag.byteValueEnumName,
              value: ReadValue(reader)
            };
          } else {
            property.value = {
              type: tag.propertyTagType.children[0].name,
              value: reader.readString()
            };
          }
        } else {
          if (tag.byteValueEnumName === "None") {
            property.value = {
              type: tag.byteValueEnumName,
              value: ReadValue(reader)
            };
          } else {
            property.value = {
              type: tag.byteValueEnumName,
              value: reader.readString()
            };
          }
        }
      }
      ByteProperty2.Parse = Parse;
      function ReadValue(reader) {
        return reader.readByte();
      }
      ByteProperty2.ReadValue = ReadValue;
      function Serialize(writer, property) {
        if (FPropertyTag_1.FPropertyTag.IsCompletePropertyTagType(writer)) {
          if (property.propertyTagType.children.length === 0) {
            SerializeValue(writer, property.value.value);
          } else {
            writer.writeString(property.value.value);
          }
        } else {
          if (property.value.type === "None") {
            SerializeValue(writer, property.value.value);
          } else {
            writer.writeString(property.value.value);
          }
        }
      }
      ByteProperty2.Serialize = Serialize;
      function SerializeValue(writer, value) {
        writer.writeByte(value);
      }
      ByteProperty2.SerializeValue = SerializeValue;
    })(ByteProperty || (exports2.ByteProperty = ByteProperty = {}));
  }
});

// node_modules/@etothepii/satisfactory-file-parser/build/parser/satisfactory/types/property/generic/DoubleProperty.js
var require_DoubleProperty = __commonJS({
  "node_modules/@etothepii/satisfactory-file-parser/build/parser/satisfactory/types/property/generic/DoubleProperty.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.DoubleProperty = exports2.isDoubleProperty = void 0;
    var isDoubleProperty = (property) => property !== null && !Array.isArray(property) && property.propertyTagType?.name === "DoubleProperty";
    exports2.isDoubleProperty = isDoubleProperty;
    var DoubleProperty;
    (function(DoubleProperty2) {
      function Parse(reader, property) {
        property.value = ReadValue(reader);
      }
      DoubleProperty2.Parse = Parse;
      function ReadValue(reader) {
        return reader.readDouble();
      }
      DoubleProperty2.ReadValue = ReadValue;
      function Serialize(writer, property) {
        SerializeValue(writer, property.value);
      }
      DoubleProperty2.Serialize = Serialize;
      function SerializeValue(writer, value) {
        writer.writeDouble(value);
      }
      DoubleProperty2.SerializeValue = SerializeValue;
    })(DoubleProperty || (exports2.DoubleProperty = DoubleProperty = {}));
  }
});

// node_modules/@etothepii/satisfactory-file-parser/build/parser/satisfactory/types/property/generic/EnumProperty.js
var require_EnumProperty = __commonJS({
  "node_modules/@etothepii/satisfactory-file-parser/build/parser/satisfactory/types/property/generic/EnumProperty.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.EnumProperty = exports2.isEnumProperty = void 0;
    var isEnumProperty = (property) => property !== null && !Array.isArray(property) && property.propertyTagType?.name === "EnumProperty";
    exports2.isEnumProperty = isEnumProperty;
    var EnumProperty;
    (function(EnumProperty2) {
      function Parse(reader, property, tag) {
        property.value = {
          name: tag.enumValueEnumName,
          value: ReadValue(reader)
        };
      }
      EnumProperty2.Parse = Parse;
      function ReadValue(reader) {
        return reader.readString();
      }
      EnumProperty2.ReadValue = ReadValue;
      function Serialize(writer, property) {
        SerializeValue(writer, property.value.value);
      }
      EnumProperty2.Serialize = Serialize;
      function SerializeValue(writer, value) {
        writer.writeString(value);
      }
      EnumProperty2.SerializeValue = SerializeValue;
    })(EnumProperty || (exports2.EnumProperty = EnumProperty = {}));
  }
});

// node_modules/@etothepii/satisfactory-file-parser/build/parser/satisfactory/types/property/generic/FloatProperty.js
var require_FloatProperty = __commonJS({
  "node_modules/@etothepii/satisfactory-file-parser/build/parser/satisfactory/types/property/generic/FloatProperty.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.FloatProperty = exports2.isFloatProperty = void 0;
    var isFloatProperty = (property) => property !== null && !Array.isArray(property) && property.propertyTagType?.name === "FloatProperty";
    exports2.isFloatProperty = isFloatProperty;
    var FloatProperty;
    (function(FloatProperty2) {
      function Parse(reader, property) {
        property.value = ReadValue(reader);
      }
      FloatProperty2.Parse = Parse;
      function ReadValue(reader) {
        return reader.readFloat32();
      }
      FloatProperty2.ReadValue = ReadValue;
      function Serialize(writer, property) {
        SerializeValue(writer, property.value);
      }
      FloatProperty2.Serialize = Serialize;
      function SerializeValue(writer, value) {
        writer.writeFloat32(value);
      }
      FloatProperty2.SerializeValue = SerializeValue;
    })(FloatProperty || (exports2.FloatProperty = FloatProperty = {}));
  }
});

// node_modules/@etothepii/satisfactory-file-parser/build/parser/satisfactory/types/property/generic/Int64Property.js
var require_Int64Property = __commonJS({
  "node_modules/@etothepii/satisfactory-file-parser/build/parser/satisfactory/types/property/generic/Int64Property.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.Int64Property = exports2.isInt64Property = void 0;
    var isInt64Property = (property) => property !== null && !Array.isArray(property) && property.propertyTagType?.name === "Int64Property";
    exports2.isInt64Property = isInt64Property;
    var Int64Property;
    (function(Int64Property2) {
      function Parse(reader, property) {
        property.value = ReadValue(reader);
      }
      Int64Property2.Parse = Parse;
      function ReadValue(reader) {
        return reader.readInt64().toString();
      }
      Int64Property2.ReadValue = ReadValue;
      function Serialize(writer, property) {
        SerializeValue(writer, property.value);
      }
      Int64Property2.Serialize = Serialize;
      function SerializeValue(writer, value) {
        writer.writeInt64(BigInt(value));
      }
      Int64Property2.SerializeValue = SerializeValue;
    })(Int64Property || (exports2.Int64Property = Int64Property = {}));
  }
});

// node_modules/@etothepii/satisfactory-file-parser/build/parser/satisfactory/types/property/generic/InterfaceProperty.js
var require_InterfaceProperty = __commonJS({
  "node_modules/@etothepii/satisfactory-file-parser/build/parser/satisfactory/types/property/generic/InterfaceProperty.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.InterfaceProperty = exports2.isInterfaceProperty = void 0;
    var ObjectReference_1 = require_ObjectReference();
    var isInterfaceProperty = (property) => property !== null && !Array.isArray(property) && property.propertyTagType?.name === "InterfaceProperty";
    exports2.isInterfaceProperty = isInterfaceProperty;
    var InterfaceProperty;
    (function(InterfaceProperty2) {
      function Parse(reader, property) {
        property.value = ReadValue(reader);
      }
      InterfaceProperty2.Parse = Parse;
      function ReadValue(reader) {
        return ObjectReference_1.ObjectReference.read(reader);
      }
      InterfaceProperty2.ReadValue = ReadValue;
      function Serialize(writer, property) {
        SerializeValue(writer, property.value);
      }
      InterfaceProperty2.Serialize = Serialize;
      function SerializeValue(writer, value) {
        ObjectReference_1.ObjectReference.write(writer, value);
      }
      InterfaceProperty2.SerializeValue = SerializeValue;
    })(InterfaceProperty || (exports2.InterfaceProperty = InterfaceProperty = {}));
  }
});

// node_modules/@etothepii/satisfactory-file-parser/build/parser/satisfactory/types/property/generic/IntProperty.js
var require_IntProperty = __commonJS({
  "node_modules/@etothepii/satisfactory-file-parser/build/parser/satisfactory/types/property/generic/IntProperty.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.IntProperty = exports2.isIntProperty = void 0;
    var isIntProperty = (property) => property !== null && !Array.isArray(property) && property.propertyTagType?.name === "IntProperty";
    exports2.isIntProperty = isIntProperty;
    var IntProperty;
    (function(IntProperty2) {
      function Parse(reader, property) {
        property.value = ReadValue(reader);
      }
      IntProperty2.Parse = Parse;
      function ReadValue(reader) {
        return reader.readInt32();
      }
      IntProperty2.ReadValue = ReadValue;
      function Serialize(writer, property) {
        SerializeValue(writer, property.value);
      }
      IntProperty2.Serialize = Serialize;
      function SerializeValue(writer, value) {
        writer.writeInt32(value);
      }
      IntProperty2.SerializeValue = SerializeValue;
    })(IntProperty || (exports2.IntProperty = IntProperty = {}));
  }
});

// node_modules/@etothepii/satisfactory-file-parser/build/parser/satisfactory/types/property/generic/ObjectProperty.js
var require_ObjectProperty = __commonJS({
  "node_modules/@etothepii/satisfactory-file-parser/build/parser/satisfactory/types/property/generic/ObjectProperty.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.ObjectProperty = exports2.isObjectProperty = void 0;
    var ObjectReference_1 = require_ObjectReference();
    var isObjectProperty = (property) => property !== null && !Array.isArray(property) && property.propertyTagType?.name === "ObjectProperty";
    exports2.isObjectProperty = isObjectProperty;
    var ObjectProperty;
    (function(ObjectProperty2) {
      function Parse(reader, property) {
        property.value = ReadValue(reader);
      }
      ObjectProperty2.Parse = Parse;
      function ReadValue(reader) {
        return ObjectReference_1.ObjectReference.read(reader);
      }
      ObjectProperty2.ReadValue = ReadValue;
      function Serialize(writer, property) {
        SerializeValue(writer, property.value);
      }
      ObjectProperty2.Serialize = Serialize;
      function SerializeValue(writer, value) {
        ObjectReference_1.ObjectReference.write(writer, value);
      }
      ObjectProperty2.SerializeValue = SerializeValue;
    })(ObjectProperty || (exports2.ObjectProperty = ObjectProperty = {}));
  }
});

// node_modules/@etothepii/satisfactory-file-parser/build/parser/satisfactory/types/structs/SoftObjectReference.js
var require_SoftObjectReference = __commonJS({
  "node_modules/@etothepii/satisfactory-file-parser/build/parser/satisfactory/types/structs/SoftObjectReference.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.SoftObjectReference = void 0;
    var SoftObjectReference;
    (function(SoftObjectReference2) {
      SoftObjectReference2.read = (reader) => {
        return {
          pathName: reader.readString(),
          instanceName: reader.readString(),
          subPathString: reader.readInt32()
        };
      };
      SoftObjectReference2.write = (writer, ref) => {
        writer.writeString(ref.pathName);
        writer.writeString(ref.instanceName);
        writer.writeInt32(ref.subPathString);
      };
    })(SoftObjectReference || (exports2.SoftObjectReference = SoftObjectReference = {}));
  }
});

// node_modules/@etothepii/satisfactory-file-parser/build/parser/satisfactory/types/property/generic/SoftObjectProperty.js
var require_SoftObjectProperty = __commonJS({
  "node_modules/@etothepii/satisfactory-file-parser/build/parser/satisfactory/types/property/generic/SoftObjectProperty.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.SoftObjectProperty = exports2.isSoftObjectProperty = void 0;
    var SoftObjectReference_1 = require_SoftObjectReference();
    var isSoftObjectProperty = (property) => property !== null && !Array.isArray(property) && property.propertyTagType?.name === "SoftObjectProperty";
    exports2.isSoftObjectProperty = isSoftObjectProperty;
    var SoftObjectProperty;
    (function(SoftObjectProperty2) {
      function Parse(reader, property) {
        property.value = ReadValue(reader);
      }
      SoftObjectProperty2.Parse = Parse;
      function ReadValue(reader) {
        return SoftObjectReference_1.SoftObjectReference.read(reader);
      }
      SoftObjectProperty2.ReadValue = ReadValue;
      function Serialize(writer, property) {
        SerializeValue(writer, property.value);
      }
      SoftObjectProperty2.Serialize = Serialize;
      function SerializeValue(writer, value) {
        SoftObjectReference_1.SoftObjectReference.write(writer, value);
      }
      SoftObjectProperty2.SerializeValue = SerializeValue;
    })(SoftObjectProperty || (exports2.SoftObjectProperty = SoftObjectProperty = {}));
  }
});

// node_modules/@etothepii/satisfactory-file-parser/build/parser/satisfactory/types/property/generic/StrProperty.js
var require_StrProperty = __commonJS({
  "node_modules/@etothepii/satisfactory-file-parser/build/parser/satisfactory/types/property/generic/StrProperty.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.StrProperty = exports2.isStrProperty = void 0;
    var isStrProperty = (property) => property !== null && !Array.isArray(property) && property.propertyTagType?.name === "StrProperty";
    exports2.isStrProperty = isStrProperty;
    var StrProperty;
    (function(StrProperty2) {
      function Parse(reader, currentProperty) {
        currentProperty.value = ReadValue(reader);
      }
      StrProperty2.Parse = Parse;
      function ReadValue(reader) {
        return reader.readString();
      }
      StrProperty2.ReadValue = ReadValue;
      function Serialize(writer, property) {
        SerializeValue(writer, property.value);
      }
      StrProperty2.Serialize = Serialize;
      function SerializeValue(writer, value) {
        writer.writeString(value);
      }
      StrProperty2.SerializeValue = SerializeValue;
    })(StrProperty || (exports2.StrProperty = StrProperty = {}));
  }
});

// node_modules/@etothepii/satisfactory-file-parser/build/parser/unreal-engine/ETextHistoryType.js
var require_ETextHistoryType = __commonJS({
  "node_modules/@etothepii/satisfactory-file-parser/build/parser/unreal-engine/ETextHistoryType.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.ETextHistoryType = void 0;
    var ETextHistoryType;
    (function(ETextHistoryType2) {
      ETextHistoryType2[ETextHistoryType2["None"] = -1] = "None";
      ETextHistoryType2[ETextHistoryType2["Base"] = 0] = "Base";
      ETextHistoryType2[ETextHistoryType2["NamedFormat"] = 1] = "NamedFormat";
      ETextHistoryType2[ETextHistoryType2["OrderedFormat"] = 2] = "OrderedFormat";
      ETextHistoryType2[ETextHistoryType2["ArgumentFormat"] = 3] = "ArgumentFormat";
      ETextHistoryType2[ETextHistoryType2["AsNumber"] = 4] = "AsNumber";
      ETextHistoryType2[ETextHistoryType2["AsPercent"] = 5] = "AsPercent";
      ETextHistoryType2[ETextHistoryType2["AsCurrency"] = 6] = "AsCurrency";
      ETextHistoryType2[ETextHistoryType2["AsDate"] = 7] = "AsDate";
      ETextHistoryType2[ETextHistoryType2["AsTime"] = 8] = "AsTime";
      ETextHistoryType2[ETextHistoryType2["AsDateTime"] = 9] = "AsDateTime";
      ETextHistoryType2[ETextHistoryType2["Transform"] = 10] = "Transform";
      ETextHistoryType2[ETextHistoryType2["StringTableEntry"] = 11] = "StringTableEntry";
      ETextHistoryType2[ETextHistoryType2["TextGenerator"] = 12] = "TextGenerator";
    })(ETextHistoryType || (exports2.ETextHistoryType = ETextHistoryType = {}));
  }
});

// node_modules/@etothepii/satisfactory-file-parser/build/parser/satisfactory/types/property/generic/TextProperty.js
var require_TextProperty = __commonJS({
  "node_modules/@etothepii/satisfactory-file-parser/build/parser/satisfactory/types/property/generic/TextProperty.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.TextProperty = exports2.isTextProperty = void 0;
    var ETextHistoryType_1 = require_ETextHistoryType();
    var isTextProperty = (property) => property !== null && !Array.isArray(property) && property.propertyTagType?.name === "TextProperty";
    exports2.isTextProperty = isTextProperty;
    var TextProperty;
    (function(TextProperty2) {
      function Parse(reader, property) {
        property.value = TextProperty2.ReadValue(reader);
      }
      TextProperty2.Parse = Parse;
      function ReadValue(reader) {
        const prop = {
          flags: reader.readUint32(),
          historyType: reader.readInt8()
        };
        switch (prop.historyType) {
          case ETextHistoryType_1.ETextHistoryType.Base:
            prop.namespace = reader.readString();
            prop.key = reader.readString();
            prop.value = reader.readString();
            break;
          case ETextHistoryType_1.ETextHistoryType.NamedFormat:
          case ETextHistoryType_1.ETextHistoryType.ArgumentFormat:
            prop.sourceFmt = ReadValue(reader);
            const argumentsCount = reader.readInt32();
            prop.arguments = [];
            for (let i = 0; i < argumentsCount; i++) {
              let currentArgumentsData = {};
              currentArgumentsData.name = reader.readString();
              currentArgumentsData.valueType = reader.readByte();
              switch (currentArgumentsData.valueType) {
                case 4:
                  currentArgumentsData.argumentValue = ReadValue(reader);
                  break;
                default:
                  throw new Error("Unimplemented FormatArgumentType `" + currentArgumentsData.valueType);
              }
              prop.arguments.push(currentArgumentsData);
            }
            break;
          case ETextHistoryType_1.ETextHistoryType.Transform:
            prop.sourceText = ReadValue(reader);
            prop.transformType = reader.readByte();
            break;
          case ETextHistoryType_1.ETextHistoryType.StringTableEntry:
            prop.tableId = reader.readString();
            prop.textKey = reader.readString();
            break;
          case ETextHistoryType_1.ETextHistoryType.None:
            prop.hasCultureInvariantString = reader.readInt32() === 1;
            if (prop.hasCultureInvariantString) {
              prop.value = reader.readString();
            }
            break;
          default:
            throw new Error("Unimplemented TextProperty historyType " + prop.historyType);
        }
        return prop;
      }
      TextProperty2.ReadValue = ReadValue;
      function Serialize(writer, property) {
        SerializeValue(writer, property.value);
      }
      TextProperty2.Serialize = Serialize;
      function SerializeValue(writer, value) {
        writer.writeUint32(value.flags);
        writer.writeInt8(value.historyType);
        switch (value.historyType) {
          case ETextHistoryType_1.ETextHistoryType.Base:
            writer.writeString(value.namespace);
            writer.writeString(value.key);
            writer.writeString(value.value);
            break;
          case ETextHistoryType_1.ETextHistoryType.NamedFormat:
          case ETextHistoryType_1.ETextHistoryType.ArgumentFormat:
            SerializeValue(writer, value.sourceFmt);
            writer.writeInt32(value.arguments.length);
            for (const arg of value.arguments) {
              let currentArgumentsData = {};
              writer.writeString(arg.name);
              writer.writeByte(arg.valueType);
              switch (arg.valueType) {
                case 4:
                  SerializeValue(writer, arg.argumentValue);
                  break;
                default:
                  throw new Error("Unimplemented FormatArgumentType `" + currentArgumentsData.valueType);
              }
            }
            break;
          case ETextHistoryType_1.ETextHistoryType.Transform:
            SerializeValue(writer, value.sourceText);
            writer.writeByte(value.transformType);
            break;
          case ETextHistoryType_1.ETextHistoryType.StringTableEntry:
            writer.writeString(value.tableId);
            writer.writeString(value.textKey);
            break;
          case ETextHistoryType_1.ETextHistoryType.None:
            writer.writeInt32(value.hasCultureInvariantString ? 1 : 0);
            if (value.hasCultureInvariantString) {
              writer.writeString(value.value);
            }
            break;
          default:
            throw new Error("Unimplemented historyType `" + value.historyType);
        }
      }
      TextProperty2.SerializeValue = SerializeValue;
    })(TextProperty || (exports2.TextProperty = TextProperty = {}));
  }
});

// node_modules/@etothepii/satisfactory-file-parser/build/parser/satisfactory/types/structs/binary/FClientIdentityInfo.js
var require_FClientIdentityInfo = __commonJS({
  "node_modules/@etothepii/satisfactory-file-parser/build/parser/satisfactory/types/structs/binary/FClientIdentityInfo.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.FClientIdentityInfo = void 0;
    var FClientIdentityInfo;
    (function(FClientIdentityInfo2) {
      FClientIdentityInfo2.read = (reader) => {
        const offlineId = reader.readString();
        const numAccountIds = reader.readInt32();
        const accountIds = {};
        for (let i = 0; i < numAccountIds; i++) {
          const platformFlagMaybe = reader.readByte();
          const idSize = reader.readInt32();
          const accountId = Array.from(reader.readBytes(idSize));
          accountIds[platformFlagMaybe] = accountId;
        }
        return {
          offlineId,
          accountIds
        };
      };
      FClientIdentityInfo2.write = (writer, value) => {
        writer.writeString(value.offlineId);
        writer.writeInt32(Object.values(value.accountIds).length);
        for (const [platformFlagMaybe, accountId] of Object.entries(value.accountIds)) {
          writer.writeByte(Number(platformFlagMaybe));
          writer.writeInt32(accountId.length);
          writer.writeBytesArray(accountId);
        }
      };
    })(FClientIdentityInfo || (exports2.FClientIdentityInfo = FClientIdentityInfo = {}));
  }
});

// node_modules/@etothepii/satisfactory-file-parser/build/parser/satisfactory/types/structs/binary/FColor.js
var require_FColor = __commonJS({
  "node_modules/@etothepii/satisfactory-file-parser/build/parser/satisfactory/types/structs/binary/FColor.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.FColor = void 0;
    var col4_1 = require_col4();
    var FColor;
    (function(FColor2) {
      FColor2.read = (reader) => {
        return col4_1.col4.ParseBGRA(reader);
      };
      FColor2.write = (writer, value) => {
        col4_1.col4.SerializeBGRA(writer, value);
      };
    })(FColor || (exports2.FColor = FColor = {}));
  }
});

// node_modules/@etothepii/satisfactory-file-parser/build/parser/satisfactory/types/structs/mods/FicsItNetworks/FINItemStateFileSystem.js
var require_FINItemStateFileSystem = __commonJS({
  "node_modules/@etothepii/satisfactory-file-parser/build/parser/satisfactory/types/structs/mods/FicsItNetworks/FINItemStateFileSystem.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.FINItemStateFileSystem = void 0;
    var ObjectReference_1 = require_ObjectReference();
    var FINItemStateFileSystem;
    (function(FINItemStateFileSystem2) {
      FINItemStateFileSystem2.ExactStructReference = {
        levelName: "",
        pathName: "/Script/FicsItNetworksComputer.FINItemStateFileSystem"
      };
      FINItemStateFileSystem2.IsFINItemStateFileSystem = (struct) => {
        return ObjectReference_1.ObjectReference.IsEqual(struct.structReference, FINItemStateFileSystem2.ExactStructReference);
      };
      FINItemStateFileSystem2.read = (reader, numBytes) => {
        return Array.from(reader.readBytes(numBytes));
      };
      FINItemStateFileSystem2.write = (writer, rawBytes) => {
        writer.writeBytesArray(rawBytes);
      };
    })(FINItemStateFileSystem || (exports2.FINItemStateFileSystem = FINItemStateFileSystem = {}));
  }
});

// node_modules/@etothepii/satisfactory-file-parser/build/parser/satisfactory/types/structs/FGDynamicStruct.js
var require_FGDynamicStruct = __commonJS({
  "node_modules/@etothepii/satisfactory-file-parser/build/parser/satisfactory/types/structs/FGDynamicStruct.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.FGDynamicStruct = void 0;
    var PropertiesList_1 = require_PropertiesList();
    var FINItemStateFileSystem_1 = require_FINItemStateFileSystem();
    var ObjectReference_1 = require_ObjectReference();
    var FGDynamicStruct;
    (function(FGDynamicStruct2) {
      FGDynamicStruct2.Parse = (reader) => {
        const struct = {
          hasValidStruct: reader.readInt32() >= 1
        };
        if (struct.hasValidStruct) {
          struct.structReference = ObjectReference_1.ObjectReference.read(reader);
          const savedPayloadSize = reader.readInt32();
          if (reader.context.mods.FicsItNetworks !== void 0 && FINItemStateFileSystem_1.FINItemStateFileSystem.IsFINItemStateFileSystem(struct)) {
            struct.rawBytes = FINItemStateFileSystem_1.FINItemStateFileSystem.read(reader, savedPayloadSize);
          } else {
            struct.properties = PropertiesList_1.PropertiesList.ParseList(reader);
          }
        }
        return struct;
      };
      FGDynamicStruct2.Serialize = (writer, struct) => {
        writer.writeInt32(struct.hasValidStruct ? 1 : 0);
        if (struct.hasValidStruct) {
          ObjectReference_1.ObjectReference.write(writer, struct.structReference);
          const before = writer.getBufferPosition();
          writer.writeInt32Zero();
          if (FINItemStateFileSystem_1.FINItemStateFileSystem.IsFINItemStateFileSystem(struct)) {
            FINItemStateFileSystem_1.FINItemStateFileSystem.write(writer, struct.rawBytes);
          } else {
            PropertiesList_1.PropertiesList.SerializeList(writer, struct.properties);
          }
          writer.writeBinarySizeFromPosition(before, before + 4);
        }
      };
    })(FGDynamicStruct || (exports2.FGDynamicStruct = FGDynamicStruct = {}));
  }
});

// node_modules/@etothepii/satisfactory-file-parser/build/parser/satisfactory/types/structs/binary/FInventoryItem.js
var require_FInventoryItem = __commonJS({
  "node_modules/@etothepii/satisfactory-file-parser/build/parser/satisfactory/types/structs/binary/FInventoryItem.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.FInventoryItem = void 0;
    var save_custom_version_1 = require_save_custom_version();
    var FGDynamicStruct_1 = require_FGDynamicStruct();
    var ObjectReference_1 = require_ObjectReference();
    var FInventoryItem;
    (function(FInventoryItem2) {
      function read(reader) {
        let value = {
          itemReference: ObjectReference_1.ObjectReference.read(reader)
        };
        if (reader.context.saveVersion.object >= save_custom_version_1.SaveCustomVersion.RefactoredInventoryItemState) {
          value.itemState = FGDynamicStruct_1.FGDynamicStruct.Parse(reader);
        } else {
          value.legacyItemStateActor = ObjectReference_1.ObjectReference.read(reader);
        }
        return value;
      }
      FInventoryItem2.read = read;
      function write(writer, value) {
        ObjectReference_1.ObjectReference.write(writer, value.itemReference);
        if (writer.context.saveVersion.object >= save_custom_version_1.SaveCustomVersion.RefactoredInventoryItemState) {
          FGDynamicStruct_1.FGDynamicStruct.Serialize(writer, value.itemState);
        } else {
          ObjectReference_1.ObjectReference.write(writer, value.legacyItemStateActor);
        }
      }
      FInventoryItem2.write = write;
    })(FInventoryItem || (exports2.FInventoryItem = FInventoryItem = {}));
  }
});

// node_modules/@etothepii/satisfactory-file-parser/build/parser/satisfactory/types/structs/binary/FLinearColor.js
var require_FLinearColor = __commonJS({
  "node_modules/@etothepii/satisfactory-file-parser/build/parser/satisfactory/types/structs/binary/FLinearColor.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.FLinearColor = void 0;
    var col4_1 = require_col4();
    var FLinearColor;
    (function(FLinearColor2) {
      FLinearColor2.read = (reader) => {
        return col4_1.col4.ParseRGBA(reader);
      };
      FLinearColor2.write = (writer, value) => {
        col4_1.col4.SerializeRGBA(writer, value);
      };
    })(FLinearColor || (exports2.FLinearColor = FLinearColor = {}));
  }
});

// node_modules/@etothepii/satisfactory-file-parser/build/parser/satisfactory/types/structs/binary/FUniqueNetIdRepl.js
var require_FUniqueNetIdRepl = __commonJS({
  "node_modules/@etothepii/satisfactory-file-parser/build/parser/satisfactory/types/structs/binary/FUniqueNetIdRepl.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.FUniqueNetIdRepl = void 0;
    var FUniqueNetIdRepl;
    (function(FUniqueNetIdRepl2) {
      function read(reader, size) {
        const flags2 = 0;
        const rawData = Array.from(reader.readBytes(size));
        return {
          flags: flags2,
          rawData
        };
      }
      FUniqueNetIdRepl2.read = read;
      function write(writer, replId) {
        writer.writeBytes(new Uint8Array(replId.rawData));
      }
      FUniqueNetIdRepl2.write = write;
    })(FUniqueNetIdRepl || (exports2.FUniqueNetIdRepl = FUniqueNetIdRepl = {}));
  }
});

// node_modules/@etothepii/satisfactory-file-parser/build/parser/satisfactory/types/structs/DynamicStructPropertyValue.js
var require_DynamicStructPropertyValue = __commonJS({
  "node_modules/@etothepii/satisfactory-file-parser/build/parser/satisfactory/types/structs/DynamicStructPropertyValue.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.DynamicStructPropertyValue = void 0;
    var PropertiesList_1 = require_PropertiesList();
    var DynamicStructPropertyValue;
    (function(DynamicStructPropertyValue2) {
      DynamicStructPropertyValue2.read = (reader, type) => {
        const data = {
          type,
          properties: {}
        };
        data.properties = PropertiesList_1.PropertiesList.ParseList(reader);
        return data;
      };
      DynamicStructPropertyValue2.write = (writer, data) => {
        PropertiesList_1.PropertiesList.SerializeList(writer, data.properties);
      };
    })(DynamicStructPropertyValue || (exports2.DynamicStructPropertyValue = DynamicStructPropertyValue = {}));
  }
});

// node_modules/@etothepii/satisfactory-file-parser/build/parser/satisfactory/types/structs/mods/FicsItCam/FICFrameRange.js
var require_FICFrameRange = __commonJS({
  "node_modules/@etothepii/satisfactory-file-parser/build/parser/satisfactory/types/structs/mods/FicsItCam/FICFrameRange.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.FICFrameRange = void 0;
    var FICFrameRange;
    (function(FICFrameRange2) {
      FICFrameRange2.read = (reader) => {
        return {
          begin: reader.readInt64().toString(),
          end: reader.readInt64().toString()
        };
      };
      FICFrameRange2.write = (writer, value) => {
        writer.writeInt64(BigInt(value.begin));
        writer.writeInt64(BigInt(value.end));
      };
    })(FICFrameRange || (exports2.FICFrameRange = FICFrameRange = {}));
  }
});

// node_modules/@etothepii/satisfactory-file-parser/build/parser/satisfactory/types/structs/mods/FicsItNetworks/FINDynamicStructHolder.js
var require_FINDynamicStructHolder = __commonJS({
  "node_modules/@etothepii/satisfactory-file-parser/build/parser/satisfactory/types/structs/mods/FicsItNetworks/FINDynamicStructHolder.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.FINDynamicStructHolder = void 0;
    var PropertiesList_1 = require_PropertiesList();
    var FINDynamicStructHolder;
    (function(FINDynamicStructHolder2) {
      FINDynamicStructHolder2.read = (reader, size) => {
        const structHolder = {
          unk0: reader.readInt32(),
          subtype: reader.readString(),
          properties: {},
          remainingBytes: []
        };
        if (structHolder.subtype.length === 0) {
          return structHolder;
        }
        switch (structHolder.subtype) {
          case "/Script/FicsItNetworks.FINGPUT2DC_Box":
          case "/Script/FicsItNetworksComputer.FINGPUT2DC_Box":
          case "/Script/FicsItNetworksComputer.FINGPUT2DC_Text":
          case "/Script/FicsItNetworksComputer.FINGPUT2DC_PushClipRect":
          case "/Script/FicsItNetworksComputer.FINGPUT2DC_PopClip":
          case "/Script/FicsItNetworksLua.FINEventFilter":
          case "/Script/FactoryGame.PrefabSignData":
            structHolder.properties = PropertiesList_1.PropertiesList.ParseList(reader);
            break;
          case "/Script/FicsItNetworks.FINGPUT2DC_Lines":
          case "/Script/FicsItNetworksComputer.FINGPUT2DC_Lines":
            structHolder.remainingBytes = Array.from(reader.readBytes(size));
            break;
          default:
            structHolder.remainingBytes = Array.from(reader.readBytes(size));
            break;
        }
        return structHolder;
      };
      FINDynamicStructHolder2.write = (writer, structHolder) => {
        writer.writeInt32(structHolder.unk0);
        writer.writeString(structHolder.subtype);
        if (structHolder.subtype.length === 0) {
          return;
        }
        switch (structHolder.subtype) {
          case "/Script/FicsItNetworks.FINGPUT2DC_Box":
          case "/Script/FicsItNetworksComputer.FINGPUT2DC_Box":
          case "/Script/FicsItNetworksComputer.FINGPUT2DC_Text":
          case "/Script/FicsItNetworksComputer.FINGPUT2DC_PushClipRect":
          case "/Script/FicsItNetworksComputer.FINGPUT2DC_PopClip":
          case "/Script/FicsItNetworksLua.FINEventFilter":
          case "/Script/FactoryGame.PrefabSignData":
            PropertiesList_1.PropertiesList.SerializeList(writer, structHolder.properties);
            break;
          case "/Script/FicsItNetworks.FINGPUT2DC_Lines":
          case "/Script/FicsItNetworksComputer.FINGPUT2DC_Lines":
            writer.writeBytes(new Uint8Array(structHolder.remainingBytes));
            break;
          default:
            writer.writeBytes(new Uint8Array(structHolder.remainingBytes));
            break;
        }
      };
    })(FINDynamicStructHolder || (exports2.FINDynamicStructHolder = FINDynamicStructHolder = {}));
  }
});

// node_modules/@etothepii/satisfactory-file-parser/build/parser/satisfactory/types/structs/mods/FicsItNetworks/FINGPUT1BufferPixel.js
var require_FINGPUT1BufferPixel = __commonJS({
  "node_modules/@etothepii/satisfactory-file-parser/build/parser/satisfactory/types/structs/mods/FicsItNetworks/FINGPUT1BufferPixel.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.FINGPUT1BufferPixel = void 0;
    var col4_1 = require_col4();
    var FINGPUT1BufferPixel;
    (function(FINGPUT1BufferPixel2) {
      FINGPUT1BufferPixel2.read = (reader) => {
        const bufferpixel = {
          character: reader.readHex(2),
          foreGroundColor: col4_1.col4.ParseRGBA(reader),
          backgroundColor: col4_1.col4.ParseRGBA(reader)
        };
        return bufferpixel;
      };
      FINGPUT1BufferPixel2.write = (writer, bufferpixel) => {
        writer.writeHex(bufferpixel.character);
        col4_1.col4.SerializeRGBA(writer, bufferpixel.foreGroundColor);
        col4_1.col4.SerializeRGBA(writer, bufferpixel.backgroundColor);
      };
    })(FINGPUT1BufferPixel || (exports2.FINGPUT1BufferPixel = FINGPUT1BufferPixel = {}));
  }
});

// node_modules/@etothepii/satisfactory-file-parser/build/parser/satisfactory/save/object-references-list.js
var require_object_references_list = __commonJS({
  "node_modules/@etothepii/satisfactory-file-parser/build/parser/satisfactory/save/object-references-list.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.ObjectReferencesList = void 0;
    var ObjectReference_1 = require_ObjectReference();
    var ObjectReferencesList;
    (function(ObjectReferencesList2) {
      ObjectReferencesList2.SerializeList = (writer, collectables) => {
        writer.writeInt32(collectables.length);
        for (const collectable of collectables) {
          ObjectReference_1.ObjectReference.write(writer, collectable);
        }
      };
      ObjectReferencesList2.ReadList = (reader) => {
        const collected = [];
        let count = reader.readInt32();
        for (let i = 0; i < count; i++) {
          collected.push(ObjectReference_1.ObjectReference.read(reader));
        }
        return collected;
      };
    })(ObjectReferencesList || (exports2.ObjectReferencesList = ObjectReferencesList = {}));
  }
});

// node_modules/@etothepii/satisfactory-file-parser/build/parser/satisfactory/types/structs/mods/FicsItNetworks/FINNetworkTrace.js
var require_FINNetworkTrace = __commonJS({
  "node_modules/@etothepii/satisfactory-file-parser/build/parser/satisfactory/types/structs/mods/FicsItNetworks/FINNetworkTrace.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.FINNetworkTrace = void 0;
    var ObjectReference_1 = require_ObjectReference();
    var FINNetworkTrace;
    (function(FINNetworkTrace2) {
      FINNetworkTrace2.read = (reader) => {
        const firTrace = {
          reference: ObjectReference_1.ObjectReference.read(reader)
        };
        const hasPrevious = reader.readInt32() >= 1;
        if (hasPrevious) {
          firTrace.previous = FINNetworkTrace2.read(reader);
        }
        const hasStep = reader.readInt32() >= 1;
        if (hasStep) {
          firTrace.step = reader.readString();
        }
        return firTrace;
      };
      FINNetworkTrace2.write = (writer, firTrace) => {
        ObjectReference_1.ObjectReference.write(writer, firTrace.reference);
        const hasPrevious = firTrace.previous !== void 0;
        writer.writeInt32(hasPrevious ? 1 : 0);
        if (hasPrevious) {
          FINNetworkTrace2.write(writer, firTrace.previous);
        }
        const hasStep = firTrace.step !== void 0;
        writer.writeInt32(hasStep ? 1 : 0);
        if (hasStep) {
          writer.writeString(firTrace.step);
        }
      };
    })(FINNetworkTrace || (exports2.FINNetworkTrace = FINNetworkTrace = {}));
  }
});

// node_modules/@etothepii/satisfactory-file-parser/build/parser/satisfactory/types/structs/mods/FicsItNetworks/FINLuaRuntimePersistenceState.js
var require_FINLuaRuntimePersistenceState = __commonJS({
  "node_modules/@etothepii/satisfactory-file-parser/build/parser/satisfactory/types/structs/mods/FicsItNetworks/FINLuaRuntimePersistenceState.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.FINLuaRuntimePersistenceState = void 0;
    var object_references_list_1 = require_object_references_list();
    var FINNetworkTrace_1 = require_FINNetworkTrace();
    var FINLuaRuntimePersistenceState;
    (function(FINLuaRuntimePersistenceState2) {
      FINLuaRuntimePersistenceState2.read = (reader, size) => {
        const start = reader.getBufferPosition();
        const state = {
          traces: [],
          references: [],
          thread: "",
          globals: "",
          structs: [],
          remainingRawData: []
        };
        const countTraces = reader.readInt32();
        for (let i = 0; i < countTraces; i++) {
          state.traces.push(FINNetworkTrace_1.FINNetworkTrace.read(reader));
        }
        state.references = object_references_list_1.ObjectReferencesList.ReadList(reader);
        state.thread = reader.readString();
        state.globals = reader.readString();
        const remainingSize = size - (reader.getBufferPosition() - start);
        state.remainingRawData = Array.from(reader.readBytes(remainingSize));
        return state;
      };
      FINLuaRuntimePersistenceState2.write = (writer, state) => {
        writer.writeInt32(state.traces.length);
        for (const trace of state.traces) {
          FINNetworkTrace_1.FINNetworkTrace.write(writer, trace);
        }
        object_references_list_1.ObjectReferencesList.SerializeList(writer, state.references);
        writer.writeString(state.thread);
        writer.writeString(state.globals);
        writer.writeBytesArray(state.remainingRawData);
      };
    })(FINLuaRuntimePersistenceState || (exports2.FINLuaRuntimePersistenceState = FINLuaRuntimePersistenceState = {}));
  }
});

// node_modules/@etothepii/satisfactory-file-parser/build/parser/satisfactory/types/structs/mods/ModularLoadBalancers/FLBBalancerIndexing.js
var require_FLBBalancerIndexing = __commonJS({
  "node_modules/@etothepii/satisfactory-file-parser/build/parser/satisfactory/types/structs/mods/ModularLoadBalancers/FLBBalancerIndexing.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.FLBBalancerIndexing = void 0;
    var FLBBalancerIndexing;
    (function(FLBBalancerIndexing2) {
      FLBBalancerIndexing2.read = (reader) => {
        return {
          mNormalIndex: reader.readInt32(),
          mOverflowIndex: reader.readInt32(),
          mFilterIndex: reader.readInt32()
        };
      };
      FLBBalancerIndexing2.write = (writer, value) => {
        writer.writeInt32(value.mNormalIndex);
        writer.writeInt32(value.mOverflowIndex);
        writer.writeInt32(value.mFilterIndex);
      };
    })(FLBBalancerIndexing || (exports2.FLBBalancerIndexing = FLBBalancerIndexing = {}));
  }
});

// node_modules/@etothepii/satisfactory-file-parser/build/parser/satisfactory/types/structs/vec4.js
var require_vec4 = __commonJS({
  "node_modules/@etothepii/satisfactory-file-parser/build/parser/satisfactory/types/structs/vec4.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.vec4 = void 0;
    var vec3_1 = require_vec3();
    var vec4;
    (function(vec42) {
      vec42.Parse = (reader) => {
        return {
          ...vec3_1.vec3.Parse(reader),
          w: reader.readDouble()
        };
      };
      vec42.Serialize = (writer, vec) => {
        vec3_1.vec3.Serialize(writer, vec);
        writer.writeDouble(vec.w);
      };
      vec42.ParseF = (reader) => {
        return {
          ...vec3_1.vec3.ParseF(reader),
          w: reader.readFloat32()
        };
      };
      vec42.SerializeF = (writer, vec) => {
        vec3_1.vec3.SerializeF(writer, vec);
        writer.writeFloat32(vec.w);
      };
    })(vec4 || (exports2.vec4 = vec4 = {}));
  }
});

// node_modules/@etothepii/satisfactory-file-parser/build/parser/satisfactory/types/property/generic/containers/StructProperty.js
var require_StructProperty = __commonJS({
  "node_modules/@etothepii/satisfactory-file-parser/build/parser/satisfactory/types/property/generic/containers/StructProperty.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.StructProperty = exports2.isStructProperty = void 0;
    var save_custom_version_1 = require_save_custom_version();
    var FClientIdentityInfo_1 = require_FClientIdentityInfo();
    var FColor_1 = require_FColor();
    var FInventoryItem_1 = require_FInventoryItem();
    var FLinearColor_1 = require_FLinearColor();
    var FPlayerInfoHandle_1 = require_FPlayerInfoHandle();
    var FUniqueNetIdRepl_1 = require_FUniqueNetIdRepl();
    var GUID_1 = require_GUID();
    var DynamicStructPropertyValue_1 = require_DynamicStructPropertyValue();
    var FICFrameRange_1 = require_FICFrameRange();
    var FINDynamicStructHolder_1 = require_FINDynamicStructHolder();
    var FINGPUT1BufferPixel_1 = require_FINGPUT1BufferPixel();
    var FINLuaRuntimePersistenceState_1 = require_FINLuaRuntimePersistenceState();
    var FINNetworkTrace_1 = require_FINNetworkTrace();
    var FLBBalancerIndexing_1 = require_FLBBalancerIndexing();
    var vec2_1 = require_vec2();
    var vec3_1 = require_vec3();
    var vec4_1 = require_vec4();
    var isStructProperty = (property) => !Array.isArray(property) && property.propertyTagType.name === "StructProperty";
    exports2.isStructProperty = isStructProperty;
    var StructProperty;
    (function(StructProperty2) {
      function Parse(reader, property, tag) {
        const before = reader.getBufferPosition();
        property.value = ParseValue(reader, property.propertyTagType.children[0], tag.binarySize);
        const readBytes = reader.getBufferPosition() - before;
        if (readBytes !== tag.binarySize) {
          if (tag.binarySize - readBytes === 4) {
            reader.skipBytes(tag.binarySize - readBytes);
          } else {
            throw new Error(`possibly corrupt. Read ${readBytes} for structproperty of ${JSON.stringify(property.propertyTagType.children[0].name)}, but ${tag.binarySize} were indicated.`);
          }
        }
      }
      StructProperty2.Parse = Parse;
      function ParseValue(reader, propertyTagType, size) {
        let value;
        switch (propertyTagType.name) {
          case "Color":
            value = FColor_1.FColor.read(reader);
            break;
          case "IntPoint":
            value = reader.readInt64().toString();
            break;
          case "LinearColor":
            value = FLinearColor_1.FLinearColor.read(reader);
            break;
          case "Vector2D":
            value = reader.context.saveVersion.object >= save_custom_version_1.SaveCustomVersion.SwitchTo64BitSaveArchive ? vec2_1.vec2.Parse(reader) : vec2_1.vec2.ParseF(reader);
            break;
          case "Vector":
          case "Rotator":
            value = reader.context.saveVersion.object >= save_custom_version_1.SaveCustomVersion.SwitchTo64BitSaveArchive ? vec3_1.vec3.Parse(reader) : vec3_1.vec3.ParseF(reader);
            break;
          case "Quat":
          case "Vector4":
          case "Vector4D":
            value = reader.context.saveVersion.object >= save_custom_version_1.SaveCustomVersion.SwitchTo64BitSaveArchive ? vec4_1.vec4.Parse(reader) : vec4_1.vec4.ParseF(reader);
            break;
          case "Box":
            value = reader.context.saveVersion.object >= save_custom_version_1.SaveCustomVersion.SwitchTo64BitSaveArchive ? {
              min: vec3_1.vec3.Parse(reader),
              max: vec3_1.vec3.Parse(reader),
              isValid: reader.readByte() >= 1
            } : {
              min: vec3_1.vec3.ParseF(reader),
              max: vec3_1.vec3.ParseF(reader),
              isValid: reader.readByte() >= 1
            };
            break;
          case "RailroadTrackPosition":
            value = {
              root: reader.readString(),
              instanceName: reader.readString(),
              offset: reader.readFloat32(),
              forward: reader.readFloat32()
            };
            break;
          case "TimerHandle":
            value = reader.readString();
            break;
          case "Guid":
            value = GUID_1.GUID.read(reader);
            break;
          case "ClientIdentityInfo":
            value = FClientIdentityInfo_1.FClientIdentityInfo.read(reader);
            break;
          case "InventoryItem":
            value = FInventoryItem_1.FInventoryItem.read(reader);
            break;
          case "FluidBox":
            value = {
              value: reader.readFloat32()
            };
            break;
          case "SlateBrush":
            value = reader.readString();
            break;
          case "DateTime":
            value = reader.readInt64().toString();
            break;
          case "UniqueNetIdRepl":
            value = FUniqueNetIdRepl_1.FUniqueNetIdRepl.read(reader, size);
            break;
          case "PlayerInfoHandle":
            value = FPlayerInfoHandle_1.FPlayerInfoHandle.read(reader);
            break;
          case "FICFrameRange":
            value = FICFrameRange_1.FICFrameRange.read(reader);
            break;
          case "LBBalancerIndexing":
            value = FLBBalancerIndexing_1.FLBBalancerIndexing.read(reader);
            break;
          case "FINNetworkTrace":
          case "FIRTrace":
            value = FINNetworkTrace_1.FINNetworkTrace.read(reader);
            break;
          case "FINGPUT1BufferPixel":
            value = FINGPUT1BufferPixel_1.FINGPUT1BufferPixel.read(reader);
            break;
          case "FIRInstancedStruct":
            value = FINDynamicStructHolder_1.FINDynamicStructHolder.read(reader, size);
            break;
          case "FINLuaProcessorStateStorage":
          case "FINLuaRuntimePersistenceState":
            value = FINLuaRuntimePersistenceState_1.FINLuaRuntimePersistenceState.read(reader, size);
            break;
          default:
            value = DynamicStructPropertyValue_1.DynamicStructPropertyValue.read(reader, propertyTagType.name);
            break;
        }
        return value;
      }
      StructProperty2.ParseValue = ParseValue;
      function Serialize(writer, property) {
        StructProperty2.SerializeValue(writer, property.propertyTagType.children[0].name, property.value);
      }
      StructProperty2.Serialize = Serialize;
      function SerializeValue(writer, subtype, value) {
        switch (subtype) {
          case "Color":
            FColor_1.FColor.write(writer, value);
            break;
          case "IntPoint":
            writer.writeInt64(BigInt(value));
            break;
          case "LinearColor":
            FLinearColor_1.FLinearColor.write(writer, value);
            break;
          case "Vector2D":
            value = value;
            if (writer.context.saveVersion.object >= save_custom_version_1.SaveCustomVersion.SwitchTo64BitSaveArchive) {
              vec2_1.vec2.Serialize(writer, value);
            } else {
              vec2_1.vec2.SerializeF(writer, value);
            }
            break;
          case "Vector":
          case "Rotator":
            value = value;
            if (writer.context.saveVersion.object >= save_custom_version_1.SaveCustomVersion.SwitchTo64BitSaveArchive) {
              vec3_1.vec3.Serialize(writer, value);
            } else {
              vec3_1.vec3.SerializeF(writer, value);
            }
            break;
          case "Quat":
          case "Vector4":
          case "Vector4D":
            value = value;
            if (writer.context.saveVersion.object >= save_custom_version_1.SaveCustomVersion.SwitchTo64BitSaveArchive) {
              vec4_1.vec4.Serialize(writer, value);
            } else {
              vec4_1.vec4.SerializeF(writer, value);
            }
            break;
          case "Box":
            value = value;
            if (writer.context.saveVersion.object >= save_custom_version_1.SaveCustomVersion.SwitchTo64BitSaveArchive) {
              vec3_1.vec3.Serialize(writer, value.min);
              vec3_1.vec3.Serialize(writer, value.max);
            } else {
              vec3_1.vec3.SerializeF(writer, value.min);
              vec3_1.vec3.SerializeF(writer, value.max);
            }
            writer.writeByte(value.isValid ? 1 : 0);
            break;
          case "RailroadTrackPosition":
            value = value;
            writer.writeString(value.root);
            writer.writeString(value.instanceName);
            writer.writeFloat32(value.offset);
            writer.writeFloat32(value.forward);
            break;
          case "TimerHandle":
            value = value;
            writer.writeString(value);
            break;
          case "Guid":
            GUID_1.GUID.write(writer, value);
            break;
          case "ClientIdentityInfo":
            FClientIdentityInfo_1.FClientIdentityInfo.write(writer, value);
            break;
          case "InventoryItem":
            FInventoryItem_1.FInventoryItem.write(writer, value);
            break;
          case "FluidBox":
            value = value;
            writer.writeFloat32(value.value);
            break;
          case "SlateBrush":
            writer.writeString(value);
            break;
          case "DateTime":
            value = value;
            writer.writeInt64(BigInt(value));
            break;
          case "UniqueNetIdRepl":
            FUniqueNetIdRepl_1.FUniqueNetIdRepl.write(writer, value);
            break;
          case "PlayerInfoHandle":
            FPlayerInfoHandle_1.FPlayerInfoHandle.write(writer, value);
            break;
          case "FICFrameRange":
            FICFrameRange_1.FICFrameRange.write(writer, value);
            break;
          case "LBBalancerIndexing":
            FLBBalancerIndexing_1.FLBBalancerIndexing.write(writer, value);
            break;
          case "FINNetworkTrace":
          case "FIRTrace":
            FINNetworkTrace_1.FINNetworkTrace.write(writer, value);
            break;
          case "FINGPUT1BufferPixel":
            FINGPUT1BufferPixel_1.FINGPUT1BufferPixel.write(writer, value);
            break;
          case "FIRInstancedStruct":
            FINDynamicStructHolder_1.FINDynamicStructHolder.write(writer, value);
            break;
          case "FINLuaProcessorStateStorage":
          case "FINLuaRuntimePersistenceState":
            FINLuaRuntimePersistenceState_1.FINLuaRuntimePersistenceState.write(writer, value);
            break;
          default:
            DynamicStructPropertyValue_1.DynamicStructPropertyValue.write(writer, value);
            break;
        }
      }
      StructProperty2.SerializeValue = SerializeValue;
    })(StructProperty || (exports2.StructProperty = StructProperty = {}));
  }
});

// node_modules/@etothepii/satisfactory-file-parser/build/parser/satisfactory/types/property/generic/containers/ArrayProperty.js
var require_ArrayProperty = __commonJS({
  "node_modules/@etothepii/satisfactory-file-parser/build/parser/satisfactory/types/property/generic/containers/ArrayProperty.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.ArrayProperty = exports2.isArrayProperty = void 0;
    var parser_error_1 = require_parser_error();
    var save_custom_version_1 = require_save_custom_version();
    var FPropertyTag_1 = require_FPropertyTag();
    var BoolProperty_1 = require_BoolProperty();
    var ByteProperty_1 = require_ByteProperty();
    var DoubleProperty_1 = require_DoubleProperty();
    var EnumProperty_1 = require_EnumProperty();
    var FloatProperty_1 = require_FloatProperty();
    var Int64Property_1 = require_Int64Property();
    var InterfaceProperty_1 = require_InterfaceProperty();
    var IntProperty_1 = require_IntProperty();
    var ObjectProperty_1 = require_ObjectProperty();
    var SoftObjectProperty_1 = require_SoftObjectProperty();
    var StrProperty_1 = require_StrProperty();
    var TextProperty_1 = require_TextProperty();
    var StructProperty_1 = require_StructProperty();
    var isArrayProperty = (property) => property !== null && !Array.isArray(property) && property.propertyTagType?.name === "ArrayProperty";
    exports2.isArrayProperty = isArrayProperty;
    var ArrayProperty;
    (function(ArrayProperty2) {
      function Parse(reader, tag, property) {
        const elementCount = reader.readInt32();
        switch (property.propertyTagType.children[0].name) {
          case "FloatProperty":
            property.values = new Array(elementCount).fill(0).map(() => FloatProperty_1.FloatProperty.ReadValue(reader));
            break;
          case "BoolProperty":
            property.values = new Array(elementCount).fill(0).map(() => BoolProperty_1.BoolProperty.ReadValue(reader));
            break;
          case "IntProperty":
            property.values = new Array(elementCount).fill(0).map(() => IntProperty_1.IntProperty.ReadValue(reader));
            break;
          case "Int64Property":
            property.values = new Array(elementCount).fill(0).map(() => Int64Property_1.Int64Property.ReadValue(reader));
            break;
          case "DoubleProperty":
            property.values = new Array(elementCount).fill(0).map(() => DoubleProperty_1.DoubleProperty.ReadValue(reader));
            break;
          case "ByteProperty":
            property.values = new Array(elementCount).fill(0).map(() => ByteProperty_1.ByteProperty.ReadValue(reader));
            break;
          case "StrProperty":
            property.values = new Array(elementCount).fill(0).map(() => StrProperty_1.StrProperty.ReadValue(reader));
            break;
          case "EnumProperty":
            property.values = new Array(elementCount).fill(0).map(() => EnumProperty_1.EnumProperty.ReadValue(reader));
            break;
          case "TextProperty":
            property.values = new Array(elementCount).fill(0).map(() => TextProperty_1.TextProperty.ReadValue(reader));
            break;
          case "InterfaceProperty":
            property.values = new Array(elementCount).fill(0).map(() => InterfaceProperty_1.InterfaceProperty.ReadValue(reader));
            break;
          case "ObjectProperty":
            property.values = new Array(elementCount).fill(0).map(() => ObjectProperty_1.ObjectProperty.ReadValue(reader));
            break;
          case "SoftObjectProperty":
            property.values = new Array(elementCount).fill(0).map(() => SoftObjectProperty_1.SoftObjectProperty.ReadValue(reader));
            break;
          case "StructProperty":
            let binarySizeToCheck = tag.binarySize - 4;
            if (reader.context.saveVersion.object < save_custom_version_1.SaveCustomVersion.SerializeDataPackageVersionAndCustomVersions) {
              const innerTag = FPropertyTag_1.FPropertyTag.read(reader);
              property.structTag = innerTag;
              property.propertyTagType.children[0] = innerTag.propertyTagType;
              binarySizeToCheck = property.structTag.binarySize;
            }
            property.values = new Array(elementCount).fill(0).map(() => StructProperty_1.StructProperty.ParseValue(reader, tag.propertyTagType.children[0].children[0], binarySizeToCheck));
            break;
          default:
            throw new parser_error_1.UnimplementedError(`Unknown array property subtype ${JSON.stringify(property.propertyTagType.children[0].name)} for ${property.propertyTagType.name}. Not implemented.`);
        }
      }
      ArrayProperty2.Parse = Parse;
      function Serialize(writer, property) {
        writer.writeInt32(property.values.length);
        switch (property.propertyTagType.children[0].name) {
          case "FloatProperty":
            property.values.forEach((value) => FloatProperty_1.FloatProperty.SerializeValue(writer, value));
            break;
          case "BoolProperty":
            property.values.forEach((value) => BoolProperty_1.BoolProperty.SerializeValue(writer, value));
            break;
          case "IntProperty":
            property.values.forEach((value) => IntProperty_1.IntProperty.SerializeValue(writer, value));
            break;
          case "Int64Property":
            property.values.forEach((value) => Int64Property_1.Int64Property.SerializeValue(writer, value));
            break;
          case "DoubleProperty":
            property.values.forEach((value) => DoubleProperty_1.DoubleProperty.SerializeValue(writer, value));
            break;
          case "ByteProperty":
            property.values.forEach((value) => ByteProperty_1.ByteProperty.SerializeValue(writer, value));
            break;
          case "StrProperty":
            property.values.forEach((value) => StrProperty_1.StrProperty.SerializeValue(writer, value));
            break;
          case "EnumProperty":
            property.values.forEach((value) => EnumProperty_1.EnumProperty.SerializeValue(writer, value));
            break;
          case "TextProperty":
            property.values.forEach((value) => TextProperty_1.TextProperty.SerializeValue(writer, value));
            break;
          case "InterfaceProperty":
            property.values.forEach((value) => InterfaceProperty_1.InterfaceProperty.SerializeValue(writer, value));
            break;
          case "ObjectProperty":
            property.values.forEach((value) => ObjectProperty_1.ObjectProperty.SerializeValue(writer, value));
            break;
          case "SoftObjectProperty":
            property.values.forEach((value) => SoftObjectProperty_1.SoftObjectProperty.SerializeValue(writer, value));
            break;
          case "StructProperty":
            if (writer.context.saveVersion.object < save_custom_version_1.SaveCustomVersion.SerializeDataPackageVersionAndCustomVersions) {
              FPropertyTag_1.FPropertyTag.write(writer, property.structTag);
            }
            property.values.forEach((value) => StructProperty_1.StructProperty.SerializeValue(writer, property.propertyTagType.children[0].children[0].name, value));
            break;
          default:
            throw new parser_error_1.UnimplementedError(`Unknown array property to serialize. ${property.type ?? ""}, ${property.subtype ?? ""}`);
        }
      }
      ArrayProperty2.Serialize = Serialize;
    })(ArrayProperty || (exports2.ArrayProperty = ArrayProperty = {}));
  }
});

// node_modules/@etothepii/satisfactory-file-parser/build/parser/satisfactory/types/structs/binary/LBBalancerIndexing.js
var require_LBBalancerIndexing = __commonJS({
  "node_modules/@etothepii/satisfactory-file-parser/build/parser/satisfactory/types/structs/binary/LBBalancerIndexing.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.LBBalancerIndexing = void 0;
    var LBBalancerIndexing;
    (function(LBBalancerIndexing2) {
      function read(reader) {
        return {
          mNormalIndex: reader.readInt32(),
          mOverflowIndex: reader.readInt32(),
          mFilterIndex: reader.readInt32()
        };
      }
      LBBalancerIndexing2.read = read;
      function write(writer, handle) {
        writer.writeInt32(handle.mNormalIndex);
        writer.writeInt32(handle.mOverflowIndex);
        writer.writeInt32(handle.mFilterIndex);
      }
      LBBalancerIndexing2.write = write;
    })(LBBalancerIndexing || (exports2.LBBalancerIndexing = LBBalancerIndexing = {}));
  }
});

// node_modules/@etothepii/satisfactory-file-parser/build/parser/satisfactory/types/property/generic/containers/MapProperty.js
var require_MapProperty = __commonJS({
  "node_modules/@etothepii/satisfactory-file-parser/build/parser/satisfactory/types/property/generic/containers/MapProperty.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.MapProperty = exports2.isMapProperty = void 0;
    var parser_error_1 = require_parser_error();
    var LBBalancerIndexing_1 = require_LBBalancerIndexing();
    var DynamicStructPropertyValue_1 = require_DynamicStructPropertyValue();
    var vec3_1 = require_vec3();
    var ByteProperty_1 = require_ByteProperty();
    var EnumProperty_1 = require_EnumProperty();
    var Int64Property_1 = require_Int64Property();
    var IntProperty_1 = require_IntProperty();
    var ObjectProperty_1 = require_ObjectProperty();
    var StrProperty_1 = require_StrProperty();
    var isMapProperty = (property) => property !== null && !Array.isArray(property) && property.propertyTagType?.name === "MapProperty";
    exports2.isMapProperty = isMapProperty;
    var MapProperty;
    (function(MapProperty2) {
      function Parse(reader, property) {
        const start = reader.getBufferPosition();
        const keyType = property.propertyTagType.children[0].name;
        const valueType = property.propertyTagType.children[1].name;
        property.numElementsToRemove = reader.readInt32();
        if (property.numElementsToRemove > 0) {
          throw new parser_error_1.UnimplementedError("MapProperty does not yet support Number of Elements to be removed. Feel free to raise an issue.");
        }
        property.values = [];
        const elementCount = reader.readInt32();
        for (let i = 0; i < elementCount; i++) {
          let key;
          let value;
          switch (keyType) {
            case "StructProperty":
              if (property.name === "mSaveData" || property.name === "mUnresolvedSaveData") {
                key = vec3_1.vec3.ParseInt(reader);
              } else {
                key = DynamicStructPropertyValue_1.DynamicStructPropertyValue.read(reader, keyType);
              }
              break;
            case "ObjectProperty":
              key = ObjectProperty_1.ObjectProperty.ReadValue(reader);
              break;
            case "StrProperty":
            case "NameProperty":
              key = StrProperty_1.StrProperty.ReadValue(reader);
              break;
            case "EnumProperty":
              key = EnumProperty_1.EnumProperty.ReadValue(reader);
              break;
            case "IntProperty":
              key = IntProperty_1.IntProperty.ReadValue(reader);
              break;
            case "Int64Property":
              key = Int64Property_1.Int64Property.ReadValue(reader);
              break;
            case "ByteProperty":
              key = ByteProperty_1.ByteProperty.ReadValue(reader);
              break;
            default:
              throw new Error(`not implemented map key type ${keyType}`);
          }
          switch (valueType) {
            case "StructProperty":
              if (property.name === "mIndexMapping" && reader.context.mods.MLBAlternates !== void 0) {
                value = LBBalancerIndexing_1.LBBalancerIndexing.read(reader);
              } else if (property.name === "Senders" && reader.context.mods.FicsItNetworks !== void 0) {
                value = DynamicStructPropertyValue_1.DynamicStructPropertyValue.read(reader, valueType);
              } else {
                value = DynamicStructPropertyValue_1.DynamicStructPropertyValue.read(reader, valueType);
              }
              break;
            case "ObjectProperty":
              value = ObjectProperty_1.ObjectProperty.ReadValue(reader);
              break;
            case "StrProperty":
            case "NameProperty":
              value = StrProperty_1.StrProperty.ReadValue(reader);
              break;
            case "EnumProperty":
              value = EnumProperty_1.EnumProperty.ReadValue(reader);
              break;
            case "IntProperty":
              value = IntProperty_1.IntProperty.ReadValue(reader);
              break;
            case "Int64Property":
              value = Int64Property_1.Int64Property.ReadValue(reader);
              break;
            case "ByteProperty":
              value = ByteProperty_1.ByteProperty.ReadValue(reader);
              break;
            default:
              throw new Error(`not implemented map value type ${valueType}`);
          }
          property.values.push([key, value]);
        }
      }
      MapProperty2.Parse = Parse;
      function Serialize(writer, property) {
        const keyType = property.propertyTagType.children[0].name;
        const valueType = property.propertyTagType.children[1].name;
        writer.writeInt32(property.numElementsToRemove ?? 0);
        writer.writeInt32(property.values.length);
        for (const entry of property.values) {
          switch (keyType) {
            case "StructProperty":
              if (property.name === "mSaveData" || property.name === "mUnresolvedSaveData") {
                vec3_1.vec3.SerializeInt(writer, entry[0]);
              } else {
                DynamicStructPropertyValue_1.DynamicStructPropertyValue.write(writer, entry[0]);
              }
              break;
            case "ObjectProperty":
              ObjectProperty_1.ObjectProperty.SerializeValue(writer, entry[0]);
              break;
            case "StrProperty":
            case "NameProperty":
              StrProperty_1.StrProperty.SerializeValue(writer, entry[0]);
              break;
            case "EnumProperty":
              EnumProperty_1.EnumProperty.SerializeValue(writer, entry[0]);
              break;
            case "IntProperty":
              IntProperty_1.IntProperty.SerializeValue(writer, entry[0]);
              break;
            case "Int64Property":
              Int64Property_1.Int64Property.SerializeValue(writer, entry[0]);
              break;
            case "ByteProperty":
              ByteProperty_1.ByteProperty.SerializeValue(writer, entry[0]);
              break;
            default:
              throw new Error(`not implemented map key type ${valueType}`);
          }
          switch (valueType) {
            case "StructProperty":
              if (property.name === "mIndexMapping" && writer.context.mods.MLBAlternates !== void 0) {
                LBBalancerIndexing_1.LBBalancerIndexing.write(writer, entry[1]);
              } else if (property.name === "Senders" && writer.context.mods.FicsItNetworks !== void 0) {
                DynamicStructPropertyValue_1.DynamicStructPropertyValue.write(writer, entry[1]);
              } else {
                DynamicStructPropertyValue_1.DynamicStructPropertyValue.write(writer, entry[1]);
              }
              break;
            case "ObjectProperty":
              ObjectProperty_1.ObjectProperty.SerializeValue(writer, entry[1]);
              break;
            case "StrProperty":
            case "NameProperty":
              StrProperty_1.StrProperty.SerializeValue(writer, entry[1]);
              break;
            case "EnumProperty":
              EnumProperty_1.EnumProperty.SerializeValue(writer, entry[1]);
              break;
            case "IntProperty":
              IntProperty_1.IntProperty.SerializeValue(writer, entry[1]);
              break;
            case "Int64Property":
              Int64Property_1.Int64Property.SerializeValue(writer, entry[1]);
              break;
            case "ByteProperty":
              ByteProperty_1.ByteProperty.SerializeValue(writer, entry[1]);
              break;
            default:
              throw new Error(`not implemented map value type ${valueType}`);
          }
        }
      }
      MapProperty2.Serialize = Serialize;
    })(MapProperty || (exports2.MapProperty = MapProperty = {}));
  }
});

// node_modules/@etothepii/satisfactory-file-parser/build/parser/satisfactory/types/property/generic/NameProperty.js
var require_NameProperty = __commonJS({
  "node_modules/@etothepii/satisfactory-file-parser/build/parser/satisfactory/types/property/generic/NameProperty.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.NameProperty = exports2.isNameProperty = void 0;
    var isNameProperty = (property) => property !== null && !Array.isArray(property) && property.propertyTagType?.name === "NameProperty";
    exports2.isNameProperty = isNameProperty;
    var NameProperty;
    (function(NameProperty2) {
      function Parse(reader, currentProperty) {
        currentProperty.value = ReadValue(reader);
      }
      NameProperty2.Parse = Parse;
      function ReadValue(reader) {
        return reader.readString();
      }
      NameProperty2.ReadValue = ReadValue;
      function Serialize(writer, property) {
        SerializeValue(writer, property.value);
      }
      NameProperty2.Serialize = Serialize;
      function SerializeValue(writer, value) {
        writer.writeString(value);
      }
      NameProperty2.SerializeValue = SerializeValue;
    })(NameProperty || (exports2.NameProperty = NameProperty = {}));
  }
});

// node_modules/@etothepii/satisfactory-file-parser/build/parser/satisfactory/types/property/generic/Uint32Property.js
var require_Uint32Property = __commonJS({
  "node_modules/@etothepii/satisfactory-file-parser/build/parser/satisfactory/types/property/generic/Uint32Property.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.Uint32Property = exports2.isUint32Property = void 0;
    var isUint32Property = (property) => property !== null && !Array.isArray(property) && property.propertyTagType?.name === "UInt32Property";
    exports2.isUint32Property = isUint32Property;
    var Uint32Property;
    (function(Uint32Property2) {
      function Parse(reader, property) {
        property.value = ReadValue(reader);
      }
      Uint32Property2.Parse = Parse;
      function ReadValue(reader) {
        return reader.readUint32();
      }
      Uint32Property2.ReadValue = ReadValue;
      function Serialize(writer, property) {
        SerializeValue(writer, property.value);
      }
      Uint32Property2.Serialize = Serialize;
      function SerializeValue(writer, value) {
        writer.writeUint32(value);
      }
      Uint32Property2.SerializeValue = SerializeValue;
    })(Uint32Property || (exports2.Uint32Property = Uint32Property = {}));
  }
});

// node_modules/@etothepii/satisfactory-file-parser/build/parser/satisfactory/types/property/generic/containers/SetProperty.js
var require_SetProperty = __commonJS({
  "node_modules/@etothepii/satisfactory-file-parser/build/parser/satisfactory/types/property/generic/containers/SetProperty.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.SetProperty = exports2.isSetProperty = void 0;
    var parser_error_1 = require_parser_error();
    var GUID_1 = require_GUID();
    var vec3_1 = require_vec3();
    var IntProperty_1 = require_IntProperty();
    var NameProperty_1 = require_NameProperty();
    var ObjectProperty_1 = require_ObjectProperty();
    var StrProperty_1 = require_StrProperty();
    var Uint32Property_1 = require_Uint32Property();
    var isSetProperty = (property) => property !== null && !Array.isArray(property) && property.propertyTagType?.name === "SetProperty";
    exports2.isSetProperty = isSetProperty;
    var SetProperty;
    (function(SetProperty2) {
      function Parse(reader, property) {
        property.numElementsToRemove = reader.readInt32();
        if (property.numElementsToRemove > 0) {
          throw new parser_error_1.UnimplementedError("SetProperty does not yet support Number of Elements to be removed. Feel free to raise an issue.");
        }
        const elementCount = reader.readInt32();
        switch (property.propertyTagType.children[0].name) {
          case "UInt32Property":
            property.values = new Array(elementCount).fill(0).map(() => Uint32Property_1.Uint32Property.ReadValue(reader));
            break;
          case "IntProperty":
            property.values = new Array(elementCount).fill(0).map(() => IntProperty_1.IntProperty.ReadValue(reader));
            break;
          case "ObjectProperty":
            property.values = new Array(elementCount).fill(0).map(() => ObjectProperty_1.ObjectProperty.ReadValue(reader));
            break;
          case "NameProperty":
            property.values = new Array(elementCount).fill(0).map(() => NameProperty_1.NameProperty.ReadValue(reader));
            break;
          case "StrProperty":
            property.values = new Array(elementCount).fill(0).map(() => StrProperty_1.StrProperty.ReadValue(reader));
            break;
          case "StructProperty":
            if (property.name === "mRemovalLocations") {
              property.values = new Array(elementCount).fill(0).map(() => vec3_1.vec3.ParseF(reader));
            } else if (property.name === "mDestroyedPickups" || property.name === "mLootedDropPods") {
              property.values = new Array(elementCount).fill(0).map(() => GUID_1.GUID.read(reader));
            } else {
              throw new parser_error_1.UnimplementedError(`Not Implemented SetProperty of StructProperty for property type ${property.name}.`);
            }
            break;
          default:
            throw new Error(`Not Implemented SetProperty of ${property.propertyTagType.children[0].name}.`);
        }
      }
      SetProperty2.Parse = Parse;
      function Serialize(writer, property) {
        writer.writeInt32(property.numElementsToRemove ?? 0);
        writer.writeInt32(property.values.length);
        switch (property.propertyTagType.children[0].name) {
          case "UInt32Property":
            property.values.forEach((value) => Uint32Property_1.Uint32Property.SerializeValue(writer, value));
            break;
          case "IntProperty":
            property.values.forEach((value) => IntProperty_1.IntProperty.SerializeValue(writer, value));
            break;
          case "ObjectProperty":
            property.values.forEach((value) => ObjectProperty_1.ObjectProperty.SerializeValue(writer, value));
            break;
          case "NameProperty":
            property.values.forEach((value) => NameProperty_1.NameProperty.SerializeValue(writer, value));
            break;
          case "StrProperty":
            property.values.forEach((value) => StrProperty_1.StrProperty.SerializeValue(writer, value));
            break;
          case "StructProperty":
            if (property.name === "mRemovalLocations") {
              property.values.forEach((v) => vec3_1.vec3.SerializeF(writer, v));
            } else if (property.name === "mDestroyedPickups" || property.name === "mLootedDropPods") {
              property.values.forEach((v) => GUID_1.GUID.write(writer, v));
            } else {
              throw new Error(`Not Implemented serializing SetProperty of StructProperty for property ${property.name}.`);
            }
            break;
          default:
            throw new Error(`Not Implemented SetProperty of ${property.propertyTagType.children[0].name}.`);
        }
      }
      SetProperty2.Serialize = Serialize;
    })(SetProperty || (exports2.SetProperty = SetProperty = {}));
  }
});

// node_modules/@etothepii/satisfactory-file-parser/build/parser/satisfactory/types/property/generic/Int8Property.js
var require_Int8Property = __commonJS({
  "node_modules/@etothepii/satisfactory-file-parser/build/parser/satisfactory/types/property/generic/Int8Property.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.Int8Property = exports2.isInt8Property = void 0;
    var isInt8Property = (property) => property !== null && !Array.isArray(property) && property.propertyTagType?.name === "Int8Property";
    exports2.isInt8Property = isInt8Property;
    var Int8Property;
    (function(Int8Property2) {
      function Parse(reader, property) {
        property.value = ReadValue(reader);
      }
      Int8Property2.Parse = Parse;
      function ReadValue(reader) {
        return reader.readInt8();
      }
      Int8Property2.ReadValue = ReadValue;
      function Serialize(writer, property) {
        Int8Property2.SerializeValue(writer, property.value);
      }
      Int8Property2.Serialize = Serialize;
      Int8Property2.SerializeValue = (writer, value) => {
        writer.writeInt8(value);
      };
    })(Int8Property || (exports2.Int8Property = Int8Property = {}));
  }
});

// node_modules/@etothepii/satisfactory-file-parser/build/parser/satisfactory/types/property/generic/SingleProperty.js
var require_SingleProperty = __commonJS({
  "node_modules/@etothepii/satisfactory-file-parser/build/parser/satisfactory/types/property/generic/SingleProperty.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.SingleProperty = exports2.isSingleProperty = void 0;
    var isSingleProperty = (property) => property !== null && !Array.isArray(property) && property.propertyTagType?.name === "SingleProperty";
    exports2.isSingleProperty = isSingleProperty;
    var SingleProperty;
    (function(SingleProperty2) {
      function Parse(reader, property) {
        property.value = ReadValue(reader);
      }
      SingleProperty2.Parse = Parse;
      function ReadValue(reader) {
        return reader.readFloat32();
      }
      SingleProperty2.ReadValue = ReadValue;
      function Serialize(writer, property) {
        SerializeValue(writer, property.value);
      }
      SingleProperty2.Serialize = Serialize;
      function SerializeValue(writer, value) {
        writer.writeFloat32(value);
      }
      SingleProperty2.SerializeValue = SerializeValue;
    })(SingleProperty || (exports2.SingleProperty = SingleProperty = {}));
  }
});

// node_modules/@etothepii/satisfactory-file-parser/build/parser/satisfactory/types/property/generic/Uint64Property.js
var require_Uint64Property = __commonJS({
  "node_modules/@etothepii/satisfactory-file-parser/build/parser/satisfactory/types/property/generic/Uint64Property.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.Uint64Property = exports2.isUInt64Property = void 0;
    var isUInt64Property = (property) => property !== null && !Array.isArray(property) && property.propertyTagType?.name === "UInt64Property";
    exports2.isUInt64Property = isUInt64Property;
    var Uint64Property;
    (function(Uint64Property2) {
      function Parse(reader, property) {
        property.value = Uint64Property2.ReadValue(reader);
      }
      Uint64Property2.Parse = Parse;
      function ReadValue(reader) {
        return reader.readUint64().toString();
      }
      Uint64Property2.ReadValue = ReadValue;
      function Serialize(writer, property) {
        Uint64Property2.SerializeValue(writer, property.value);
      }
      Uint64Property2.Serialize = Serialize;
      function SerializeValue(writer, value) {
        writer.writeUint64(BigInt(value));
      }
      Uint64Property2.SerializeValue = SerializeValue;
    })(Uint64Property || (exports2.Uint64Property = Uint64Property = {}));
  }
});

// node_modules/@etothepii/satisfactory-file-parser/build/parser/satisfactory/types/property/generic/Uint8Property.js
var require_Uint8Property = __commonJS({
  "node_modules/@etothepii/satisfactory-file-parser/build/parser/satisfactory/types/property/generic/Uint8Property.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.Uint8Property = exports2.isUint8Property = void 0;
    var isUint8Property = (property) => property !== null && !Array.isArray(property) && property.propertyTagType?.name === "UInt8Property";
    exports2.isUint8Property = isUint8Property;
    var Uint8Property;
    (function(Uint8Property2) {
      function Parse(reader, property) {
        property.value = Uint8Property2.ReadValue(reader);
      }
      Uint8Property2.Parse = Parse;
      function ReadValue(reader) {
        return reader.readUint8();
      }
      Uint8Property2.ReadValue = ReadValue;
      function Serialize(writer, property) {
        Uint8Property2.SerializeValue(writer, property.value);
      }
      Uint8Property2.Serialize = Serialize;
      function SerializeValue(writer, value) {
        writer.writeUint8(value);
      }
      Uint8Property2.SerializeValue = SerializeValue;
    })(Uint8Property || (exports2.Uint8Property = Uint8Property = {}));
  }
});

// node_modules/@etothepii/satisfactory-file-parser/build/parser/satisfactory/types/property/PropertiesList.js
var require_PropertiesList = __commonJS({
  "node_modules/@etothepii/satisfactory-file-parser/build/parser/satisfactory/types/property/PropertiesList.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.PropertiesList = void 0;
    var parser_error_1 = require_parser_error();
    var FPropertyTag_1 = require_FPropertyTag();
    var AbstractBaseProperty_1 = require_AbstractBaseProperty();
    var BoolProperty_1 = require_BoolProperty();
    var ByteProperty_1 = require_ByteProperty();
    var ArrayProperty_1 = require_ArrayProperty();
    var MapProperty_1 = require_MapProperty();
    var SetProperty_1 = require_SetProperty();
    var StructProperty_1 = require_StructProperty();
    var DoubleProperty_1 = require_DoubleProperty();
    var EnumProperty_1 = require_EnumProperty();
    var FloatProperty_1 = require_FloatProperty();
    var Int64Property_1 = require_Int64Property();
    var Int8Property_1 = require_Int8Property();
    var InterfaceProperty_1 = require_InterfaceProperty();
    var IntProperty_1 = require_IntProperty();
    var NameProperty_1 = require_NameProperty();
    var ObjectProperty_1 = require_ObjectProperty();
    var SingleProperty_1 = require_SingleProperty();
    var SoftObjectProperty_1 = require_SoftObjectProperty();
    var StrProperty_1 = require_StrProperty();
    var TextProperty_1 = require_TextProperty();
    var Uint32Property_1 = require_Uint32Property();
    var Uint64Property_1 = require_Uint64Property();
    var Uint8Property_1 = require_Uint8Property();
    var PropertiesList;
    (function(PropertiesList2) {
      function ParseList(reader) {
        const properties = {};
        let parsedProperty = PropertiesList2.ParseSingleProperty(reader);
        while (parsedProperty !== null) {
          if (properties[parsedProperty.name]) {
            if (!Array.isArray(properties[parsedProperty.name])) {
              properties[parsedProperty.name] = [properties[parsedProperty.name]];
            }
            properties[parsedProperty.name].push(parsedProperty);
          } else {
            properties[parsedProperty.name] = parsedProperty;
          }
          parsedProperty = PropertiesList2.ParseSingleProperty(reader);
        }
        return properties;
      }
      PropertiesList2.ParseList = ParseList;
      function SerializeList(writer, properties) {
        for (const property of Object.values(properties).flatMap((val) => Array.isArray(val) ? val : [val])) {
          PropertiesList2.SerializeSingleProperty(writer, property);
        }
        writer.writeString("None");
      }
      PropertiesList2.SerializeList = SerializeList;
      function ParseSingleProperty(reader) {
        const tag = FPropertyTag_1.FPropertyTag.read(reader);
        if (tag.propertyName === "None") {
          return null;
        }
        let property = AbstractBaseProperty_1.AbstractBaseProperty.CreateFromTag(tag);
        const before = reader.getBufferPosition();
        try {
          switch (property.propertyTagType.name) {
            case "BoolProperty":
              BoolProperty_1.BoolProperty.Parse(reader, property, tag);
              break;
            case "ByteProperty":
              ByteProperty_1.ByteProperty.Parse(reader, property, tag);
              break;
            case "Int8Property":
              Int8Property_1.Int8Property.Parse(reader, property);
              break;
            case "UInt8Property":
              Uint8Property_1.Uint8Property.Parse(reader, property);
              break;
            case "IntProperty":
              IntProperty_1.IntProperty.Parse(reader, property);
              break;
            case "UInt32Property":
              Uint32Property_1.Uint32Property.Parse(reader, property);
              break;
            case "Int64Property":
              Int64Property_1.Int64Property.Parse(reader, property);
              break;
            case "UInt64Property":
              Uint64Property_1.Uint64Property.Parse(reader, property);
              break;
            case "SingleProperty":
              SingleProperty_1.SingleProperty.Parse(reader, property);
              break;
            case "FloatProperty":
              FloatProperty_1.FloatProperty.Parse(reader, property);
              break;
            case "DoubleProperty":
              DoubleProperty_1.DoubleProperty.Parse(reader, property);
              break;
            case "StrProperty":
              StrProperty_1.StrProperty.Parse(reader, property);
              break;
            case "NameProperty":
              NameProperty_1.NameProperty.Parse(reader, property);
              break;
            case "ObjectProperty":
              ObjectProperty_1.ObjectProperty.Parse(reader, property);
              break;
            case "InterfaceProperty":
              InterfaceProperty_1.InterfaceProperty.Parse(reader, property);
              break;
            case "SoftObjectProperty":
              SoftObjectProperty_1.SoftObjectProperty.Parse(reader, property);
              break;
            case "EnumProperty":
              EnumProperty_1.EnumProperty.Parse(reader, property, tag);
              break;
            case "StructProperty":
              StructProperty_1.StructProperty.Parse(reader, property, tag);
              break;
            case "ArrayProperty":
              ArrayProperty_1.ArrayProperty.Parse(reader, tag, property);
              break;
            case "MapProperty":
              MapProperty_1.MapProperty.Parse(reader, property);
              break;
            case "TextProperty":
              TextProperty_1.TextProperty.Parse(reader, property);
              break;
            case "SetProperty":
              SetProperty_1.SetProperty.Parse(reader, property);
              break;
            default:
              throw new Error(`Unimplemented type ${property.propertyTagType.name}, at byte position ${reader.getBufferPosition()}`);
          }
          const readBytes = reader.getBufferPosition() - before;
          if (readBytes !== tag.binarySize) {
            throw new parser_error_1.ParserError("ParserError", `Property possibly corrupt. Read ${readBytes} bytes for ${property.propertyTagType.name} ${property.name}, but ${tag.binarySize} bytes were indicated.`);
          }
        } catch (error) {
          if (reader.context.throwErrors) {
            throw error;
          } else {
            console.warn(`property ${tag.propertyName} of type ${property.propertyTagType.name} is therefore dumped as raw bytes.`);
            reader.skipBytes(before - reader.getBufferPosition());
            property.rawBytes = Array.from(reader.readBytes(tag.binarySize));
          }
        }
        return property;
      }
      PropertiesList2.ParseSingleProperty = ParseSingleProperty;
      function SerializeSingleProperty(writer, property) {
        if (property.rawBytes !== void 0) {
          writer.writeBytesArray(property.rawBytes);
          return;
        }
        const { binarySizeLocation } = FPropertyTag_1.FPropertyTag.writeFromProperty(writer, property);
        const start = writer.getBufferPosition();
        switch (property.propertyTagType.name) {
          case "BoolProperty":
            BoolProperty_1.BoolProperty.Serialize(writer, property);
            break;
          case "ByteProperty":
            ByteProperty_1.ByteProperty.Serialize(writer, property);
            break;
          case "Int8Property":
            Int8Property_1.Int8Property.Serialize(writer, property);
            break;
          case "UInt8Property":
            Uint8Property_1.Uint8Property.Serialize(writer, property);
            break;
          case "IntProperty":
            IntProperty_1.IntProperty.Serialize(writer, property);
            break;
          case "UInt32Property":
            Uint32Property_1.Uint32Property.Serialize(writer, property);
            break;
          case "Int64Property":
            Int64Property_1.Int64Property.Serialize(writer, property);
            break;
          case "UInt64PRoperty":
            Uint64Property_1.Uint64Property.Serialize(writer, property);
            break;
          case "SingleProperty":
          case "FloatProperty":
            FloatProperty_1.FloatProperty.Serialize(writer, property);
            break;
          case "DoubleProperty":
            DoubleProperty_1.DoubleProperty.Serialize(writer, property);
            break;
          case "StrProperty":
          case "NameProperty":
            StrProperty_1.StrProperty.Serialize(writer, property);
            break;
          case "ObjectProperty":
          case "InterfaceProperty":
            ObjectProperty_1.ObjectProperty.Serialize(writer, property);
            break;
          case "SoftObjectProperty":
            SoftObjectProperty_1.SoftObjectProperty.Serialize(writer, property);
            break;
          case "EnumProperty":
            EnumProperty_1.EnumProperty.Serialize(writer, property);
            break;
          case "StructProperty":
            StructProperty_1.StructProperty.Serialize(writer, property);
            break;
          case "ArrayProperty":
            ArrayProperty_1.ArrayProperty.Serialize(writer, property);
            break;
          case "MapProperty":
            MapProperty_1.MapProperty.Serialize(writer, property);
            break;
          case "TextProperty":
            TextProperty_1.TextProperty.Serialize(writer, property);
            break;
          case "SetProperty":
            SetProperty_1.SetProperty.Serialize(writer, property);
            break;
          default:
            throw new Error(`Unimplemented type ${property.propertyTagType.name}`);
        }
        writer.writeBinarySizeFromPosition(binarySizeLocation, start);
      }
      PropertiesList2.SerializeSingleProperty = SerializeSingleProperty;
    })(PropertiesList || (exports2.PropertiesList = PropertiesList = {}));
  }
});

// node_modules/@etothepii/satisfactory-file-parser/build/parser/satisfactory/types/structs/Transform.js
var require_Transform = __commonJS({
  "node_modules/@etothepii/satisfactory-file-parser/build/parser/satisfactory/types/structs/Transform.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.Transform = void 0;
    var vec3_1 = require_vec3();
    var vec4_1 = require_vec4();
    var Transform;
    (function(Transform2) {
      Transform2.ParseF = (reader) => {
        return {
          rotation: vec4_1.vec4.ParseF(reader),
          translation: vec3_1.vec3.ParseF(reader),
          scale3d: vec3_1.vec3.ParseF(reader)
        };
      };
      Transform2.Parse = (reader) => {
        return {
          rotation: vec4_1.vec4.Parse(reader),
          translation: vec3_1.vec3.Parse(reader),
          scale3d: vec3_1.vec3.Parse(reader)
        };
      };
      Transform2.Serialize = (writer, transform) => {
        vec4_1.vec4.Serialize(writer, transform.rotation);
        vec3_1.vec3.Serialize(writer, transform.translation);
        vec3_1.vec3.Serialize(writer, transform.scale3d);
      };
      Transform2.SerializeF = (writer, transform) => {
        vec4_1.vec4.SerializeF(writer, transform.rotation);
        vec3_1.vec3.SerializeF(writer, transform.translation);
        vec3_1.vec3.SerializeF(writer, transform.scale3d);
      };
    })(Transform || (exports2.Transform = Transform = {}));
  }
});

// node_modules/@etothepii/satisfactory-file-parser/build/parser/satisfactory/types/property/special/runtime-buildable-instance-data-version.js
var require_runtime_buildable_instance_data_version = __commonJS({
  "node_modules/@etothepii/satisfactory-file-parser/build/parser/satisfactory/types/property/special/runtime-buildable-instance-data-version.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.RuntimeBuildableInstanceDataVersion = void 0;
    var RuntimeBuildableInstanceDataVersion;
    (function(RuntimeBuildableInstanceDataVersion2) {
      RuntimeBuildableInstanceDataVersion2[RuntimeBuildableInstanceDataVersion2["NoVersion"] = 0] = "NoVersion";
      RuntimeBuildableInstanceDataVersion2[RuntimeBuildableInstanceDataVersion2["InitialVersion"] = 1] = "InitialVersion";
      RuntimeBuildableInstanceDataVersion2[RuntimeBuildableInstanceDataVersion2["AddedTypeSpecificData"] = 2] = "AddedTypeSpecificData";
      RuntimeBuildableInstanceDataVersion2[RuntimeBuildableInstanceDataVersion2["AddedBuiltBy"] = 3] = "AddedBuiltBy";
      RuntimeBuildableInstanceDataVersion2[RuntimeBuildableInstanceDataVersion2["FixedUpInvalidPatternRotations"] = 4] = "FixedUpInvalidPatternRotations";
      RuntimeBuildableInstanceDataVersion2[RuntimeBuildableInstanceDataVersion2["VersionPlusOne"] = 5] = "VersionPlusOne";
      RuntimeBuildableInstanceDataVersion2[RuntimeBuildableInstanceDataVersion2["LatestVersion"] = 4] = "LatestVersion";
    })(RuntimeBuildableInstanceDataVersion || (exports2.RuntimeBuildableInstanceDataVersion = RuntimeBuildableInstanceDataVersion = {}));
  }
});

// node_modules/@etothepii/satisfactory-file-parser/build/parser/satisfactory/types/property/special/BuildableSubsystemSpecialProperties.js
var require_BuildableSubsystemSpecialProperties = __commonJS({
  "node_modules/@etothepii/satisfactory-file-parser/build/parser/satisfactory/types/property/special/BuildableSubsystemSpecialProperties.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.BuildableTypeInstance = exports2.BuildableSubsystemSpecialProperties = exports2.isBuildableSubsystemSpecialProperties = void 0;
    var save_custom_version_1 = require_save_custom_version();
    var FPlayerInfoHandle_1 = require_FPlayerInfoHandle();
    var col4_1 = require_col4();
    var FGDynamicStruct_1 = require_FGDynamicStruct();
    var ObjectReference_1 = require_ObjectReference();
    var Transform_1 = require_Transform();
    var runtime_buildable_instance_data_version_1 = require_runtime_buildable_instance_data_version();
    var isBuildableSubsystemSpecialProperties = (obj) => obj.type === "BuildableSubsystemSpecialProperties";
    exports2.isBuildableSubsystemSpecialProperties = isBuildableSubsystemSpecialProperties;
    var BuildableSubsystemSpecialProperties;
    (function(BuildableSubsystemSpecialProperties2) {
      BuildableSubsystemSpecialProperties2.Parse = (reader) => {
        const property = {
          type: "BuildableSubsystemSpecialProperties",
          buildables: [],
          currentLightweightVersion: 0
        };
        if (reader.context.saveVersion.object >= save_custom_version_1.SaveCustomVersion.LightweightBuildableSubsystemWritesRuntimeVersion) {
          property.currentLightweightVersion = reader.readInt32();
        }
        const entriesCount = reader.readInt32();
        if (entriesCount > 0) {
          for (let i = 0; i < entriesCount; i++) {
            const typeReference = ObjectReference_1.ObjectReference.read(reader);
            const count = reader.readInt32();
            const instances = [];
            for (let j = 0; j < count; j++) {
              instances.push(BuildableTypeInstance.Parse(reader, property.currentLightweightVersion ?? 1));
            }
            property.buildables.push({
              typeReference,
              instances
            });
          }
        }
        return property;
      };
      BuildableSubsystemSpecialProperties2.Serialize = (writer, property) => {
        if (writer.context.saveVersion.object >= save_custom_version_1.SaveCustomVersion.LightweightBuildableSubsystemWritesRuntimeVersion) {
          writer.writeInt32(property.currentLightweightVersion ?? 1);
        }
        writer.writeInt32(Object.keys(property.buildables).length);
        if (Object.keys(property.buildables).length > 0) {
          for (const buildable of property.buildables) {
            ObjectReference_1.ObjectReference.write(writer, buildable.typeReference);
            writer.writeInt32(buildable.instances.length);
            for (const instance of buildable.instances) {
              BuildableTypeInstance.Serialize(writer, instance, property.currentLightweightVersion ?? 1);
            }
          }
        }
      };
    })(BuildableSubsystemSpecialProperties || (exports2.BuildableSubsystemSpecialProperties = BuildableSubsystemSpecialProperties = {}));
    var BuildableTypeInstance;
    (function(BuildableTypeInstance2) {
      BuildableTypeInstance2.Parse = (reader, lightWeightVersion) => {
        const transform = Transform_1.Transform.Parse(reader);
        const usedSwatchSlot = ObjectReference_1.ObjectReference.read(reader);
        const usedMaterial = ObjectReference_1.ObjectReference.read(reader);
        const usedPattern = ObjectReference_1.ObjectReference.read(reader);
        const usedSkin = ObjectReference_1.ObjectReference.read(reader);
        const primaryColor = col4_1.col4.ParseRGBA(reader);
        const secondaryColor = col4_1.col4.ParseRGBA(reader);
        const usedPaintFinish = ObjectReference_1.ObjectReference.read(reader);
        const patternRotation = reader.readByte();
        const usedRecipe = ObjectReference_1.ObjectReference.read(reader);
        const blueprintProxy = ObjectReference_1.ObjectReference.read(reader);
        let instanceSpecificData;
        if (lightWeightVersion >= runtime_buildable_instance_data_version_1.RuntimeBuildableInstanceDataVersion.AddedTypeSpecificData) {
          instanceSpecificData = FGDynamicStruct_1.FGDynamicStruct.Parse(reader);
        }
        let builtBy;
        if (lightWeightVersion >= runtime_buildable_instance_data_version_1.RuntimeBuildableInstanceDataVersion.AddedBuiltBy) {
          builtBy = FPlayerInfoHandle_1.FPlayerInfoHandle.read(reader);
        }
        return {
          transform,
          primaryColor,
          secondaryColor,
          usedSwatchSlot,
          usedMaterial,
          usedPattern,
          usedSkin,
          usedRecipe,
          usedPaintFinish,
          patternRotation,
          blueprintProxy,
          instanceSpecificData,
          builtBy
        };
      };
      BuildableTypeInstance2.Serialize = (writer, instance, lightweightVersion) => {
        Transform_1.Transform.Serialize(writer, instance.transform);
        ObjectReference_1.ObjectReference.write(writer, instance.usedSwatchSlot);
        ObjectReference_1.ObjectReference.write(writer, instance.usedMaterial);
        ObjectReference_1.ObjectReference.write(writer, instance.usedPattern);
        ObjectReference_1.ObjectReference.write(writer, instance.usedSkin);
        col4_1.col4.SerializeRGBA(writer, instance.primaryColor);
        col4_1.col4.SerializeRGBA(writer, instance.secondaryColor);
        ObjectReference_1.ObjectReference.write(writer, instance.usedPaintFinish);
        writer.writeByte(instance.patternRotation);
        ObjectReference_1.ObjectReference.write(writer, instance.usedRecipe);
        ObjectReference_1.ObjectReference.write(writer, instance.blueprintProxy);
        if (lightweightVersion >= runtime_buildable_instance_data_version_1.RuntimeBuildableInstanceDataVersion.AddedTypeSpecificData) {
          FGDynamicStruct_1.FGDynamicStruct.Serialize(writer, instance.instanceSpecificData);
        }
        if (lightweightVersion >= runtime_buildable_instance_data_version_1.RuntimeBuildableInstanceDataVersion.AddedBuiltBy) {
          FPlayerInfoHandle_1.FPlayerInfoHandle.write(writer, instance.builtBy);
        }
      };
    })(BuildableTypeInstance || (exports2.BuildableTypeInstance = BuildableTypeInstance = {}));
  }
});

// node_modules/@etothepii/satisfactory-file-parser/build/parser/satisfactory/types/property/special/CircuitSpecialProperties.js
var require_CircuitSpecialProperties = __commonJS({
  "node_modules/@etothepii/satisfactory-file-parser/build/parser/satisfactory/types/property/special/CircuitSpecialProperties.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.CircuitSpecialProperties = exports2.isCircuitSpecialProperties = void 0;
    var ObjectReference_1 = require_ObjectReference();
    var isCircuitSpecialProperties = (obj) => obj.type === "CircuitSpecialProperties";
    exports2.isCircuitSpecialProperties = isCircuitSpecialProperties;
    var CircuitSpecialProperties;
    (function(CircuitSpecialProperties2) {
      CircuitSpecialProperties2.Parse = (reader) => {
        const count = reader.readInt32();
        const circuits = [];
        for (let i = 0; i < count; i++) {
          circuits.push({
            id: reader.readInt32(),
            objectReference: ObjectReference_1.ObjectReference.read(reader)
          });
        }
        return {
          type: "CircuitSpecialProperties",
          circuits
        };
      };
      CircuitSpecialProperties2.Serialize = (writer, property) => {
        writer.writeInt32(property.circuits.length);
        for (const circuit of property.circuits) {
          writer.writeInt32(circuit.id);
          ObjectReference_1.ObjectReference.write(writer, circuit.objectReference);
        }
      };
    })(CircuitSpecialProperties || (exports2.CircuitSpecialProperties = CircuitSpecialProperties = {}));
  }
});

// node_modules/@etothepii/satisfactory-file-parser/build/parser/satisfactory/types/structs/binary/FConveyorBeltItem.js
var require_FConveyorBeltItem = __commonJS({
  "node_modules/@etothepii/satisfactory-file-parser/build/parser/satisfactory/types/structs/binary/FConveyorBeltItem.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.FConveyorBeltItem = void 0;
    var FInventoryItem_1 = require_FInventoryItem();
    var FConveyorBeltItem;
    (function(FConveyorBeltItem2) {
      function read(reader) {
        return {
          item: FInventoryItem_1.FInventoryItem.read(reader),
          position: reader.readFloat32()
        };
      }
      FConveyorBeltItem2.read = read;
      function write(writer, value) {
        FInventoryItem_1.FInventoryItem.write(writer, value.item);
        writer.writeFloat32(value.position);
      }
      FConveyorBeltItem2.write = write;
    })(FConveyorBeltItem || (exports2.FConveyorBeltItem = FConveyorBeltItem = {}));
  }
});

// node_modules/@etothepii/satisfactory-file-parser/build/parser/satisfactory/types/structs/binary/FConveyorChainSplineSegment.js
var require_FConveyorChainSplineSegment = __commonJS({
  "node_modules/@etothepii/satisfactory-file-parser/build/parser/satisfactory/types/structs/binary/FConveyorChainSplineSegment.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.FConveyorChainSplineSegment = void 0;
    var ObjectReference_1 = require_ObjectReference();
    var vec3_1 = require_vec3();
    var FConveyorChainSplineSegment;
    (function(FConveyorChainSplineSegment2) {
      function read(reader) {
        const chainActorRef = ObjectReference_1.ObjectReference.read(reader);
        const beltRef = ObjectReference_1.ObjectReference.read(reader);
        const splinePointsCount = reader.readInt32();
        const splinePoints = [];
        for (let j = 0; j < splinePointsCount; j++) {
          splinePoints.push({
            location: vec3_1.vec3.Parse(reader),
            arriveTangent: vec3_1.vec3.Parse(reader),
            leaveTangent: vec3_1.vec3.Parse(reader)
          });
        }
        const offsetAtStart = reader.readFloat32();
        const startsAtLength = reader.readFloat32();
        const endsAtLength = reader.readFloat32();
        const firstItemIndex = reader.readInt32();
        const lastItemIndex = reader.readInt32();
        const beltIndexInChain = reader.readInt32();
        return {
          chainActorRef,
          beltRef,
          splinePoints,
          offsetAtStart,
          startsAtLength,
          endsAtLength,
          firstItemIndex,
          lastItemIndex,
          beltIndexInChain
        };
      }
      FConveyorChainSplineSegment2.read = read;
      function write(writer, belt) {
        ObjectReference_1.ObjectReference.write(writer, belt.chainActorRef);
        ObjectReference_1.ObjectReference.write(writer, belt.beltRef);
        writer.writeInt32(belt.splinePoints.length);
        for (const splinepoint of belt.splinePoints) {
          vec3_1.vec3.Serialize(writer, splinepoint.location);
          vec3_1.vec3.Serialize(writer, splinepoint.arriveTangent);
          vec3_1.vec3.Serialize(writer, splinepoint.leaveTangent);
        }
        writer.writeFloat32(belt.offsetAtStart);
        writer.writeFloat32(belt.startsAtLength);
        writer.writeFloat32(belt.endsAtLength);
        writer.writeInt32(belt.firstItemIndex);
        writer.writeInt32(belt.lastItemIndex);
        writer.writeInt32(belt.beltIndexInChain);
      }
      FConveyorChainSplineSegment2.write = write;
    })(FConveyorChainSplineSegment || (exports2.FConveyorChainSplineSegment = FConveyorChainSplineSegment = {}));
  }
});

// node_modules/@etothepii/satisfactory-file-parser/build/parser/satisfactory/types/property/special/ConveyorChainActorSpecialProperties.js
var require_ConveyorChainActorSpecialProperties = __commonJS({
  "node_modules/@etothepii/satisfactory-file-parser/build/parser/satisfactory/types/property/special/ConveyorChainActorSpecialProperties.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.ConveyorChainActorSpecialProperties = exports2.isConveyorChainActorSpecialProperties = void 0;
    var FConveyorBeltItem_1 = require_FConveyorBeltItem();
    var FConveyorChainSplineSegment_1 = require_FConveyorChainSplineSegment();
    var ObjectReference_1 = require_ObjectReference();
    var isConveyorChainActorSpecialProperties = (obj) => obj.type === "ConveyorChainActorSpecialProperties";
    exports2.isConveyorChainActorSpecialProperties = isConveyorChainActorSpecialProperties;
    var ConveyorChainActorSpecialProperties;
    (function(ConveyorChainActorSpecialProperties2) {
      ConveyorChainActorSpecialProperties2.Parse = (reader) => {
        const lastBelt = ObjectReference_1.ObjectReference.read(reader);
        const firstBelt = ObjectReference_1.ObjectReference.read(reader);
        const countBeltsInChain = reader.readInt32();
        const beltsInChain = [];
        for (let i = 0; i < countBeltsInChain; i++) {
          beltsInChain.push(FConveyorChainSplineSegment_1.FConveyorChainSplineSegment.read(reader));
        }
        const totalLength = reader.readFloat32();
        const totalNumberItemsMaybe = reader.readInt32();
        const firstChainItemIndex = reader.readInt32();
        const lastChainItemIndex = reader.readInt32();
        const countItemsInChain = reader.readInt32();
        const items = [];
        for (let n = 0; n < countItemsInChain; n++) {
          items.push(FConveyorBeltItem_1.FConveyorBeltItem.read(reader));
        }
        return {
          type: "ConveyorChainActorSpecialProperties",
          firstBelt,
          lastBelt,
          beltsInChain,
          totalLength,
          totalNumberItemsMaybe,
          firstChainItemIndex,
          lastChainItemIndex,
          items
        };
      };
      ConveyorChainActorSpecialProperties2.Serialize = (writer, property) => {
        ObjectReference_1.ObjectReference.write(writer, property.lastBelt);
        ObjectReference_1.ObjectReference.write(writer, property.firstBelt);
        writer.writeInt32(property.beltsInChain.length);
        for (const belt of property.beltsInChain) {
          FConveyorChainSplineSegment_1.FConveyorChainSplineSegment.write(writer, belt);
        }
        writer.writeFloat32(property.totalLength);
        writer.writeInt32(property.totalNumberItemsMaybe);
        writer.writeInt32(property.firstChainItemIndex);
        writer.writeInt32(property.lastChainItemIndex);
        writer.writeInt32(property.items.length);
        for (const item of property.items) {
          FConveyorBeltItem_1.FConveyorBeltItem.write(writer, item);
        }
      };
    })(ConveyorChainActorSpecialProperties || (exports2.ConveyorChainActorSpecialProperties = ConveyorChainActorSpecialProperties = {}));
  }
});

// node_modules/@etothepii/satisfactory-file-parser/build/parser/satisfactory/types/property/special/ConveyorSpecialProperties.js
var require_ConveyorSpecialProperties = __commonJS({
  "node_modules/@etothepii/satisfactory-file-parser/build/parser/satisfactory/types/property/special/ConveyorSpecialProperties.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.ConveyorSpecialProperties = exports2.isConveyorSpecialProperties = void 0;
    var isConveyorSpecialProperties = (obj) => obj.type === "ConveyorSpecialProperties";
    exports2.isConveyorSpecialProperties = isConveyorSpecialProperties;
    var ConveyorSpecialProperties;
    (function(ConveyorSpecialProperties2) {
      ConveyorSpecialProperties2.Parse = (reader) => {
        reader.readInt32Zero();
        return {
          type: "ConveyorSpecialProperties"
        };
      };
      ConveyorSpecialProperties2.Serialize = (writer, property) => {
        writer.writeInt32Zero();
      };
    })(ConveyorSpecialProperties || (exports2.ConveyorSpecialProperties = ConveyorSpecialProperties = {}));
  }
});

// node_modules/@etothepii/satisfactory-file-parser/build/parser/satisfactory/types/property/special/EmptySpecialProperties.js
var require_EmptySpecialProperties = __commonJS({
  "node_modules/@etothepii/satisfactory-file-parser/build/parser/satisfactory/types/property/special/EmptySpecialProperties.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.EmptySpecialProperties = exports2.isEmptySpecialProperties = void 0;
    var isEmptySpecialProperties = (obj) => obj.type === "EmptySpecialProperties";
    exports2.isEmptySpecialProperties = isEmptySpecialProperties;
    var EmptySpecialProperties;
    (function(EmptySpecialProperties2) {
      EmptySpecialProperties2.Parse = (reader) => {
        return {
          type: "EmptySpecialProperties"
        };
      };
      EmptySpecialProperties2.Serialize = (writer, property) => {
      };
    })(EmptySpecialProperties || (exports2.EmptySpecialProperties = EmptySpecialProperties = {}));
  }
});

// node_modules/@etothepii/satisfactory-file-parser/build/parser/satisfactory/types/property/special/ObjectsListSpecialProperties.js
var require_ObjectsListSpecialProperties = __commonJS({
  "node_modules/@etothepii/satisfactory-file-parser/build/parser/satisfactory/types/property/special/ObjectsListSpecialProperties.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.ObjectsListSpecialProperties = exports2.isObjectsListSpecialProperties = void 0;
    var object_references_list_1 = require_object_references_list();
    var isObjectsListSpecialProperties = (obj) => obj.type === "ObjectsListSpecialProperties";
    exports2.isObjectsListSpecialProperties = isObjectsListSpecialProperties;
    var ObjectsListSpecialProperties;
    (function(ObjectsListSpecialProperties2) {
      ObjectsListSpecialProperties2.Parse = (reader) => {
        const objectsList = object_references_list_1.ObjectReferencesList.ReadList(reader);
        return {
          type: "ObjectsListSpecialProperties",
          objects: objectsList
        };
      };
      ObjectsListSpecialProperties2.Serialize = (writer, property) => {
        object_references_list_1.ObjectReferencesList.SerializeList(writer, property.objects);
      };
    })(ObjectsListSpecialProperties || (exports2.ObjectsListSpecialProperties = ObjectsListSpecialProperties = {}));
  }
});

// node_modules/@etothepii/satisfactory-file-parser/build/parser/satisfactory/types/property/special/PlayerSpecialProperties.js
var require_PlayerSpecialProperties = __commonJS({
  "node_modules/@etothepii/satisfactory-file-parser/build/parser/satisfactory/types/property/special/PlayerSpecialProperties.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.PlayerSpecialProperties = exports2.isPlayerSpecialProperties = void 0;
    var isPlayerSpecialProperties = (obj) => obj.type === "PlayerSpecialProperties";
    exports2.isPlayerSpecialProperties = isPlayerSpecialProperties;
    var PlayerSpecialProperties;
    (function(PlayerSpecialProperties2) {
      PlayerSpecialProperties2.Parse = (reader) => {
        const flag = reader.readByte();
        const property = {
          type: "PlayerSpecialProperties",
          flag
        };
        switch (property.flag) {
          case 248:
            const eos = reader.readString();
            property.eosData = reader.readString();
            break;
          case 25:
            break;
          default:
            break;
        }
        return property;
      };
      PlayerSpecialProperties2.Serialize = (writer, property) => {
        writer.writeByte(property.flag);
        switch (property.flag) {
          case 248:
            writer.writeString("EOS");
            writer.writeString(property.eosData);
            break;
          case 25:
            break;
          default:
            break;
        }
      };
    })(PlayerSpecialProperties || (exports2.PlayerSpecialProperties = PlayerSpecialProperties = {}));
  }
});

// node_modules/@etothepii/satisfactory-file-parser/build/parser/satisfactory/types/property/special/PowerLineSpecialProperties.js
var require_PowerLineSpecialProperties = __commonJS({
  "node_modules/@etothepii/satisfactory-file-parser/build/parser/satisfactory/types/property/special/PowerLineSpecialProperties.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.PowerLineSpecialProperties = exports2.isPowerLineSpecialProperties = void 0;
    var save_custom_version_1 = require_save_custom_version();
    var ObjectReference_1 = require_ObjectReference();
    var vec3_1 = require_vec3();
    var isPowerLineSpecialProperties = (obj) => obj.type === "PowerLineSpecialProperties";
    exports2.isPowerLineSpecialProperties = isPowerLineSpecialProperties;
    var PowerLineSpecialProperties;
    (function(PowerLineSpecialProperties2) {
      PowerLineSpecialProperties2.Parse = (reader, remainingLen) => {
        const start = reader.getBufferPosition();
        const property = {
          type: "PowerLineSpecialProperties",
          source: ObjectReference_1.ObjectReference.read(reader),
          target: ObjectReference_1.ObjectReference.read(reader)
        };
        if (reader.context.blueprintConfigVersion !== void 0 && reader.context.saveVersion.object >= save_custom_version_1.SaveCustomVersion.AddedCachedLocationsForWire) {
          if (remainingLen - (reader.getBufferPosition() - start) >= 24) {
            property.sourceTranslation = vec3_1.vec3.ParseF(reader);
            property.targetTranslation = vec3_1.vec3.ParseF(reader);
          }
        }
        return property;
      };
      PowerLineSpecialProperties2.Serialize = (writer, property) => {
        ObjectReference_1.ObjectReference.write(writer, property.source);
        ObjectReference_1.ObjectReference.write(writer, property.target);
        if (writer.context.blueprintConfigVersion !== void 0 && writer.context.saveVersion.object >= save_custom_version_1.SaveCustomVersion.AddedCachedLocationsForWire) {
          if (property.sourceTranslation && property.targetTranslation) {
            vec3_1.vec3.SerializeF(writer, property.sourceTranslation);
            vec3_1.vec3.SerializeF(writer, property.targetTranslation);
          }
        }
      };
    })(PowerLineSpecialProperties || (exports2.PowerLineSpecialProperties = PowerLineSpecialProperties = {}));
  }
});

// node_modules/@etothepii/satisfactory-file-parser/build/parser/satisfactory/types/property/special/SpecialDroneActionProperties.js
var require_SpecialDroneActionProperties = __commonJS({
  "node_modules/@etothepii/satisfactory-file-parser/build/parser/satisfactory/types/property/special/SpecialDroneActionProperties.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.SpecialDroneActionProperties = exports2.isSpecialDroneActionProperties = void 0;
    var PropertiesList_1 = require_PropertiesList();
    var isSpecialDroneActionProperties = (obj) => obj.type === "SpecialDroneActionProperties";
    exports2.isSpecialDroneActionProperties = isSpecialDroneActionProperties;
    var SpecialDroneActionProperties;
    (function(SpecialDroneActionProperties2) {
      SpecialDroneActionProperties2.Parse = (reader) => {
        reader.readInt32();
        const countActiveActions = reader.readInt32();
        const activeActions = [];
        for (let i = 0; i < countActiveActions; i++) {
          activeActions.push({
            actionName: reader.readString(),
            properties: PropertiesList_1.PropertiesList.ParseList(reader)
          });
        }
        const countQueuedActions = reader.readInt32();
        const queuedActions = [];
        for (let i = 0; i < countQueuedActions; i++) {
          queuedActions.push({
            actionName: reader.readString(),
            properties: PropertiesList_1.PropertiesList.ParseList(reader)
          });
        }
        return {
          type: "SpecialDroneActionProperties",
          activeActions,
          queuedActions
        };
      };
      SpecialDroneActionProperties2.Serialize = (writer, property) => {
        writer.writeInt32(0);
        writer.writeInt32(property.activeActions.length);
        for (const action of property.activeActions) {
          writer.writeString(action.actionName);
          PropertiesList_1.PropertiesList.SerializeList(writer, action.properties);
        }
        writer.writeInt32(property.queuedActions.length);
        for (const action of property.queuedActions) {
          writer.writeString(action.actionName);
          PropertiesList_1.PropertiesList.SerializeList(writer, action.properties);
        }
      };
    })(SpecialDroneActionProperties || (exports2.SpecialDroneActionProperties = SpecialDroneActionProperties = {}));
  }
});

// node_modules/@etothepii/satisfactory-file-parser/build/parser/satisfactory/types/structs/VehiclePhysicsData.js
var require_VehiclePhysicsData = __commonJS({
  "node_modules/@etothepii/satisfactory-file-parser/build/parser/satisfactory/types/structs/VehiclePhysicsData.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.VehiclePhysicsData = void 0;
    var vec3_1 = require_vec3();
    var vec4_1 = require_vec4();
    var VehiclePhysicsData;
    (function(VehiclePhysicsData2) {
      VehiclePhysicsData2.Parse = (reader) => ({
        boneName: reader.readString(),
        position: vec3_1.vec3.Parse(reader),
        rotation: vec4_1.vec4.Parse(reader),
        angVelocity: vec3_1.vec3.Parse(reader),
        linVelocity: vec3_1.vec3.Parse(reader),
        flags: reader.readByte()
      });
      VehiclePhysicsData2.Serialize = (writer, data) => {
        writer.writeString(data.boneName);
        vec3_1.vec3.Serialize(writer, data.position);
        vec4_1.vec4.Serialize(writer, data.rotation);
        vec3_1.vec3.Serialize(writer, data.angVelocity);
        vec3_1.vec3.Serialize(writer, data.linVelocity);
        writer.writeByte(data.flags);
      };
    })(VehiclePhysicsData || (exports2.VehiclePhysicsData = VehiclePhysicsData = {}));
  }
});

// node_modules/@etothepii/satisfactory-file-parser/build/parser/satisfactory/types/property/special/VehicleSpecialProperties.js
var require_VehicleSpecialProperties = __commonJS({
  "node_modules/@etothepii/satisfactory-file-parser/build/parser/satisfactory/types/property/special/VehicleSpecialProperties.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.VehicleSpecialProperties = exports2.isVehicleSpecialProperties = void 0;
    var ObjectReference_1 = require_ObjectReference();
    var VehiclePhysicsData_1 = require_VehiclePhysicsData();
    var isVehicleSpecialProperties = (obj) => obj.type === "VehicleSpecialProperties";
    exports2.isVehicleSpecialProperties = isVehicleSpecialProperties;
    var VehicleSpecialProperties;
    (function(VehicleSpecialProperties2) {
      VehicleSpecialProperties2.Parse = (reader, remainingLen, typePath) => {
        const start = reader.getBufferPosition();
        const objects = [];
        const countObjects = reader.readInt32();
        for (let i = 0; i < countObjects; i++) {
          objects.push(VehiclePhysicsData_1.VehiclePhysicsData.Parse(reader));
        }
        const property = {
          type: "VehicleSpecialProperties",
          objects
        };
        const reminingVehicleSize = remainingLen - (reader.getBufferPosition() - start);
        if ((typePath === "/Game/FactoryGame/Buildable/Vehicle/Train/Locomotive/BP_Locomotive.BP_Locomotive_C" || typePath === "/Game/FactoryGame/Buildable/Vehicle/Train/Wagon/BP_FreightWagon.BP_FreightWagon_C") && reminingVehicleSize > 0) {
          property.vehicleInFront = ObjectReference_1.ObjectReference.read(reader);
          property.vehicleBehind = ObjectReference_1.ObjectReference.read(reader);
        }
        return property;
      };
      VehicleSpecialProperties2.Serialize = (writer, property) => {
        writer.writeInt32(property.objects.length);
        for (const object of property.objects) {
          VehiclePhysicsData_1.VehiclePhysicsData.Serialize(writer, object);
        }
        if (property.vehicleInFront !== void 0 && property.vehicleBehind !== void 0) {
          ObjectReference_1.ObjectReference.write(writer, property.vehicleInFront);
          ObjectReference_1.ObjectReference.write(writer, property.vehicleBehind);
        }
      };
    })(VehicleSpecialProperties || (exports2.VehicleSpecialProperties = VehicleSpecialProperties = {}));
  }
});

// node_modules/@etothepii/satisfactory-file-parser/build/parser/satisfactory/types/property/special/SpecialProperties.js
var require_SpecialProperties = __commonJS({
  "node_modules/@etothepii/satisfactory-file-parser/build/parser/satisfactory/types/property/special/SpecialProperties.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.SpecialProperties = void 0;
    var BuildableSubsystemSpecialProperties_1 = require_BuildableSubsystemSpecialProperties();
    var CircuitSpecialProperties_1 = require_CircuitSpecialProperties();
    var ConveyorChainActorSpecialProperties_1 = require_ConveyorChainActorSpecialProperties();
    var ConveyorSpecialProperties_1 = require_ConveyorSpecialProperties();
    var EmptySpecialProperties_1 = require_EmptySpecialProperties();
    var ObjectsListSpecialProperties_1 = require_ObjectsListSpecialProperties();
    var PlayerSpecialProperties_1 = require_PlayerSpecialProperties();
    var PowerLineSpecialProperties_1 = require_PowerLineSpecialProperties();
    var SpecialDroneActionProperties_1 = require_SpecialDroneActionProperties();
    var VehicleSpecialProperties_1 = require_VehicleSpecialProperties();
    var SpecialProperties;
    (function(SpecialProperties2) {
      SpecialProperties2.ParseClassSpecificSpecialProperties = (reader, typePath, remainingLen) => {
        let property;
        switch (typePath) {
          case "/Game/FactoryGame/Buildable/Factory/ConveyorBeltMk1/Build_ConveyorBeltMk1.Build_ConveyorBeltMk1_C":
          case "/Game/FactoryGame/Buildable/Factory/ConveyorBeltMk2/Build_ConveyorBeltMk2.Build_ConveyorBeltMk2_C":
          case "/Game/FactoryGame/Buildable/Factory/ConveyorBeltMk3/Build_ConveyorBeltMk3.Build_ConveyorBeltMk3_C":
          case "/Game/FactoryGame/Buildable/Factory/ConveyorBeltMk4/Build_ConveyorBeltMk4.Build_ConveyorBeltMk4_C":
          case "/Game/FactoryGame/Buildable/Factory/ConveyorBeltMk5/Build_ConveyorBeltMk5.Build_ConveyorBeltMk5_C":
          case "/Game/FactoryGame/Buildable/Factory/ConveyorBeltMk6/Build_ConveyorBeltMk6.Build_ConveyorBeltMk6_C":
          case "/Game/FactoryGame/Buildable/Factory/ConveyorLiftMk1/Build_ConveyorLiftMk1.Build_ConveyorLiftMk1_C":
          case "/Game/FactoryGame/Buildable/Factory/ConveyorLiftMk2/Build_ConveyorLiftMk2.Build_ConveyorLiftMk2_C":
          case "/Game/FactoryGame/Buildable/Factory/ConveyorLiftMk3/Build_ConveyorLiftMk3.Build_ConveyorLiftMk3_C":
          case "/Game/FactoryGame/Buildable/Factory/ConveyorLiftMk4/Build_ConveyorLiftMk4.Build_ConveyorLiftMk4_C":
          case "/Game/FactoryGame/Buildable/Factory/ConveyorLiftMk5/Build_ConveyorLiftMk5.Build_ConveyorLiftMk5_C":
          case "/Game/FactoryGame/Buildable/Factory/ConveyorLiftMk6/Build_ConveyorLiftMk6.Build_ConveyorLiftMk6_C":
            property = ConveyorSpecialProperties_1.ConveyorSpecialProperties.Parse(reader);
            break;
          case "/Game/FactoryGame/-Shared/Blueprint/BP_CircuitSubsystem.BP_CircuitSubsystem_C":
            property = CircuitSpecialProperties_1.CircuitSpecialProperties.Parse(reader);
            break;
          case "/Game/FactoryGame/-Shared/Blueprint/BP_GameState.BP_GameState_C":
          case "/Game/FactoryGame/-Shared/Blueprint/BP_GameMode.BP_GameMode_C":
            property = ObjectsListSpecialProperties_1.ObjectsListSpecialProperties.Parse(reader);
            break;
          case "/Script/FactoryGame.FGConveyorChainActor":
          case "/Script/FactoryGame.FGConveyorChainActor_RepSizeMedium":
          case "/Script/FactoryGame.FGConveyorChainActor_RepSizeLarge":
          case "/Script/FactoryGame.FGConveyorChainActor_RepSizeHuge":
          case "/Script/FactoryGame.FGConveyorChainActor_RepSizeNoCull":
            property = ConveyorChainActorSpecialProperties_1.ConveyorChainActorSpecialProperties.Parse(reader);
            break;
          case "/Game/FactoryGame/Buildable/Factory/PowerLine/Build_PowerLine.Build_PowerLine_C":
          case "/Game/FactoryGame/Events/Christmas/Buildings/PowerLineLights/Build_XmassLightsLine.Build_XmassLightsLine_C":
            property = PowerLineSpecialProperties_1.PowerLineSpecialProperties.Parse(reader, remainingLen);
            break;
          case "/Game/FactoryGame/Buildable/Vehicle/Tractor/BP_Tractor.BP_Tractor_C":
          case "/Game/FactoryGame/Buildable/Vehicle/Truck/BP_Truck.BP_Truck_C":
          case "/Game/FactoryGame/Buildable/Vehicle/Explorer/BP_Explorer.BP_Explorer_C":
          case "/Game/FactoryGame/Buildable/Vehicle/Cyberwagon/Testa_BP_WB.Testa_BP_WB_C":
          case "/Game/FactoryGame/Buildable/Vehicle/Golfcart/BP_Golfcart.BP_Golfcart_C":
          case "/Game/FactoryGame/Buildable/Vehicle/Golfcart/BP_GolfcartGold.BP_GolfcartGold_C":
          case "/Game/FactoryGame/Buildable/Vehicle/Train/Locomotive/BP_Locomotive.BP_Locomotive_C":
          case "/Game/FactoryGame/Buildable/Vehicle/Train/Wagon/BP_FreightWagon.BP_FreightWagon_C":
            property = VehicleSpecialProperties_1.VehicleSpecialProperties.Parse(reader, remainingLen, typePath);
            break;
          case "/Game/FactoryGame/Buildable/Factory/DroneStation/BP_DroneTransport.BP_DroneTransport_C":
            property = SpecialDroneActionProperties_1.SpecialDroneActionProperties.Parse(reader);
            break;
          case "/Game/FactoryGame/Character/Player/BP_PlayerState.BP_PlayerState_C":
            property = PlayerSpecialProperties_1.PlayerSpecialProperties.Parse(reader);
            break;
          case "/Script/FactoryGame.FGLightweightBuildableSubsystem":
            property = BuildableSubsystemSpecialProperties_1.BuildableSubsystemSpecialProperties.Parse(reader);
            break;
          default:
            property = EmptySpecialProperties_1.EmptySpecialProperties.Parse(reader);
            break;
        }
        return property;
      };
      SpecialProperties2.SerializeClassSpecificSpecialProperties = (writer, typePath, property) => {
        if ((0, ConveyorSpecialProperties_1.isConveyorSpecialProperties)(property)) {
          ConveyorSpecialProperties_1.ConveyorSpecialProperties.Serialize(writer, property);
        } else if ((0, CircuitSpecialProperties_1.isCircuitSpecialProperties)(property)) {
          CircuitSpecialProperties_1.CircuitSpecialProperties.Serialize(writer, property);
        } else if ((0, ConveyorChainActorSpecialProperties_1.isConveyorChainActorSpecialProperties)(property)) {
          ConveyorChainActorSpecialProperties_1.ConveyorChainActorSpecialProperties.Serialize(writer, property);
        } else if ((0, PowerLineSpecialProperties_1.isPowerLineSpecialProperties)(property)) {
          PowerLineSpecialProperties_1.PowerLineSpecialProperties.Serialize(writer, property);
        } else if ((0, ObjectsListSpecialProperties_1.isObjectsListSpecialProperties)(property)) {
          ObjectsListSpecialProperties_1.ObjectsListSpecialProperties.Serialize(writer, property);
        } else if ((0, VehicleSpecialProperties_1.isVehicleSpecialProperties)(property)) {
          VehicleSpecialProperties_1.VehicleSpecialProperties.Serialize(writer, property);
        } else if ((0, SpecialDroneActionProperties_1.isSpecialDroneActionProperties)(property)) {
          SpecialDroneActionProperties_1.SpecialDroneActionProperties.Serialize(writer, property);
        } else if ((0, PlayerSpecialProperties_1.isPlayerSpecialProperties)(property)) {
          PlayerSpecialProperties_1.PlayerSpecialProperties.Serialize(writer, property);
        } else if ((0, BuildableSubsystemSpecialProperties_1.isBuildableSubsystemSpecialProperties)(property)) {
          BuildableSubsystemSpecialProperties_1.BuildableSubsystemSpecialProperties.Serialize(writer, property);
        } else if ((0, EmptySpecialProperties_1.isEmptySpecialProperties)(property)) {
          EmptySpecialProperties_1.EmptySpecialProperties.Serialize(writer, property);
        } else {
          console.warn(`Parser is not serializing special property ${JSON.stringify(property)} of object with type ${typePath}. Unimplemented.`);
        }
      };
    })(SpecialProperties || (exports2.SpecialProperties = SpecialProperties = {}));
  }
});

// node_modules/@etothepii/satisfactory-file-parser/build/parser/satisfactory/types/objects/SaveObject.js
var require_SaveObject = __commonJS({
  "node_modules/@etothepii/satisfactory-file-parser/build/parser/satisfactory/types/objects/SaveObject.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.SaveObject = void 0;
    var parser_error_1 = require_parser_error();
    var save_custom_version_1 = require_save_custom_version();
    var PropertiesList_1 = require_PropertiesList();
    var SpecialProperties_1 = require_SpecialProperties();
    var FPropertyTag_1 = require_FPropertyTag();
    var GUID_1 = require_GUID();
    var SaveObject = class {
      constructor(typePath, rootObject, instanceName, flags2) {
        this.typePath = typePath;
        this.rootObject = rootObject;
        this.instanceName = instanceName;
        this.flags = flags2;
        this.properties = {};
        this.specialProperties = { type: "EmptySpecialProperties" };
        this.trailingData = [];
        this.saveCustomVersion = 0;
        this.shouldMigrateObjectRefsToPersistent = false;
      }
      static ParseHeader(reader, obj) {
        obj.typePath = reader.readString();
        obj.rootObject = reader.readString();
        obj.instanceName = reader.readString();
        if (reader.context.saveVersion.level >= save_custom_version_1.SaveCustomVersion.SerializeObjectFlags) {
          obj.flags = reader.readUint32();
        }
      }
      static SerializeHeader(writer, obj) {
        writer.writeString(obj.typePath);
        writer.writeString(obj.rootObject);
        writer.writeString(obj.instanceName);
        if (writer.context.saveVersion.level >= save_custom_version_1.SaveCustomVersion.SerializeObjectFlags) {
          writer.writeUint32(obj.flags ?? 0);
        }
      }
      static ParseData(obj, length, reader, typePath) {
        const start = reader.getBufferPosition();
        let remainingSize = length;
        if (FPropertyTag_1.FPropertyTag.IsCompletePropertyTagType(reader)) {
          const serializationControl = reader.readByte();
        }
        try {
          obj.properties = PropertiesList_1.PropertiesList.ParseList(reader);
          const hasGuid = reader.readInt32() > 0;
          if (hasGuid) {
            obj.guid = GUID_1.GUID.read(reader);
          }
          remainingSize = length - (reader.getBufferPosition() - start);
          obj.specialProperties = SpecialProperties_1.SpecialProperties.ParseClassSpecificSpecialProperties(reader, typePath, remainingSize);
        } catch (error) {
          if (reader.context.throwErrors) {
            throw error;
          } else {
            console.warn(`data of object ${obj.instanceName} could not be read fully. Trailing data will be filled with raw bytes.`);
          }
        }
        remainingSize = length - (reader.getBufferPosition() - start);
        if (remainingSize > 0) {
          obj.trailingData = Array.from(reader.readBytes(remainingSize));
        } else if (remainingSize < 0) {
          const error = new parser_error_1.ParserError("ParserError", `Unexpected. Read more bytes than are indicated for entity ${obj.instanceName}. bytes left to read is ${remainingSize}`);
          if (reader.context.throwErrors) {
            throw error;
          } else {
            console.warn(error);
            reader.skipBytes(-remainingSize);
          }
        }
      }
      static SerializeData(writer, obj) {
        if (FPropertyTag_1.FPropertyTag.IsCompletePropertyTagType(writer)) {
          writer.writeByte(0);
        }
        PropertiesList_1.PropertiesList.SerializeList(writer, obj.properties);
        const hasGuid = obj.guid !== void 0;
        writer.writeInt32(hasGuid ? 1 : 0);
        if (hasGuid) {
          GUID_1.GUID.write(writer, obj.guid);
        }
        SpecialProperties_1.SpecialProperties.SerializeClassSpecificSpecialProperties(writer, obj.typePath, obj.specialProperties);
        writer.writeBytesArray(obj.trailingData);
      }
    };
    exports2.SaveObject = SaveObject;
  }
});

// node_modules/@etothepii/satisfactory-file-parser/build/parser/satisfactory/types/objects/SaveComponent.js
var require_SaveComponent = __commonJS({
  "node_modules/@etothepii/satisfactory-file-parser/build/parser/satisfactory/types/objects/SaveComponent.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.SaveComponent = exports2.isSaveComponent = void 0;
    var SaveObject_1 = require_SaveObject();
    var isSaveComponent = (obj) => {
      return obj !== null && typeof obj === "object" && "type" in obj && obj.type === "SaveComponent";
    };
    exports2.isSaveComponent = isSaveComponent;
    var SaveComponent = class extends SaveObject_1.SaveObject {
      constructor(typePath, rootObject, instanceName, parentEntityName = "") {
        super(typePath, rootObject, instanceName);
        this.typePath = typePath;
        this.rootObject = rootObject;
        this.instanceName = instanceName;
        this.parentEntityName = parentEntityName;
        this.type = "SaveComponent";
      }
      static ParseHeader(reader, obj) {
        SaveObject_1.SaveObject.ParseHeader(reader, obj);
        obj.parentEntityName = reader.readString();
      }
      static SerializeHeader(writer, component) {
        SaveObject_1.SaveObject.SerializeHeader(writer, component);
        writer.writeString(component.parentEntityName);
      }
      static ParseData(component, length, reader, typePath) {
        SaveObject_1.SaveObject.ParseData(component, length, reader, typePath);
      }
    };
    exports2.SaveComponent = SaveComponent;
    SaveComponent.TypeID = 0;
  }
});

// node_modules/@etothepii/satisfactory-file-parser/build/parser/satisfactory/types/objects/SaveEntity.js
var require_SaveEntity = __commonJS({
  "node_modules/@etothepii/satisfactory-file-parser/build/parser/satisfactory/types/objects/SaveEntity.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.SaveEntity = exports2.isSaveEntity = void 0;
    var ObjectReference_1 = require_ObjectReference();
    var Transform_1 = require_Transform();
    var SaveObject_1 = require_SaveObject();
    var isSaveEntity = (obj) => {
      return obj !== null && typeof obj === "object" && "type" in obj && obj.type === "SaveEntity";
    };
    exports2.isSaveEntity = isSaveEntity;
    var SaveEntity = class extends SaveObject_1.SaveObject {
      constructor(typePath, rootObject, instanceName, parentEntityName = "", needsTransform = false) {
        super(typePath, rootObject, instanceName);
        this.typePath = typePath;
        this.rootObject = rootObject;
        this.instanceName = instanceName;
        this.parentEntityName = parentEntityName;
        this.type = "SaveEntity";
        this.needTransform = needsTransform;
        this.wasPlacedInLevel = false;
        this.parentObject = { levelName: "", pathName: "" };
        this.transform = {
          rotation: { x: 0, y: 0, z: 0, w: 1 },
          translation: { x: 0, y: 0, z: 0 },
          scale3d: { x: 1, y: 1, z: 1 }
        };
        this.components = [];
      }
      static ParseHeader(reader, obj) {
        SaveObject_1.SaveObject.ParseHeader(reader, obj);
        obj.needTransform = reader.readInt32() == 1;
        obj.transform = Transform_1.Transform.ParseF(reader);
        obj.wasPlacedInLevel = reader.readInt32() == 1;
      }
      static ParseData(entity, length, reader, typePath) {
        const start = reader.getBufferPosition();
        entity.parentObject = ObjectReference_1.ObjectReference.read(reader);
        var componentCount = reader.readInt32();
        for (let i = 0; i < componentCount; i++) {
          var componentRef = ObjectReference_1.ObjectReference.read(reader);
          entity.components.push(componentRef);
        }
        const remainingSize = length - (reader.getBufferPosition() - start);
        return SaveObject_1.SaveObject.ParseData(entity, remainingSize, reader, typePath);
      }
      static SerializeHeader(writer, entity) {
        SaveObject_1.SaveObject.SerializeHeader(writer, entity);
        writer.writeInt32(entity.needTransform ? 1 : 0);
        Transform_1.Transform.SerializeF(writer, entity.transform);
        writer.writeInt32(entity.wasPlacedInLevel ? 1 : 0);
      }
      static SerializeData(writer, entity) {
        ObjectReference_1.ObjectReference.write(writer, entity.parentObject);
        writer.writeInt32(entity.components.length);
        for (const component of entity.components) {
          writer.writeString(component.levelName);
          writer.writeString(component.pathName);
        }
        SaveObject_1.SaveObject.SerializeData(writer, entity);
      }
    };
    exports2.SaveEntity = SaveEntity;
    SaveEntity.TypeID = 1;
  }
});

// node_modules/@etothepii/satisfactory-file-parser/build/parser/satisfactory/save/level-to-destroyed-actors-map.js
var require_level_to_destroyed_actors_map = __commonJS({
  "node_modules/@etothepii/satisfactory-file-parser/build/parser/satisfactory/save/level-to-destroyed-actors-map.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.LevelToDestroyedActorsMap = void 0;
    var ObjectReference_1 = require_ObjectReference();
    var LevelToDestroyedActorsMap;
    (function(LevelToDestroyedActorsMap2) {
      LevelToDestroyedActorsMap2.read = (reader) => {
        const count = reader.readInt32();
        const map = {};
        for (let i = 0; i < count; i++) {
          const key = reader.readString();
          const elements = [];
          const elementCount = reader.readInt32();
          for (let j = 0; j < elementCount; j++) {
            elements.push(ObjectReference_1.ObjectReference.read(reader));
          }
          map[key] = elements;
        }
        return map;
      };
      LevelToDestroyedActorsMap2.write = (writer, map) => {
        writer.writeInt32(Object.keys(map).length);
        for (const entry of Object.entries(map)) {
          writer.writeString(entry[0]);
          writer.writeInt32(Object.keys(entry[1]).length);
          for (const actor of entry[1]) {
            ObjectReference_1.ObjectReference.write(writer, actor);
          }
        }
      };
    })(LevelToDestroyedActorsMap || (exports2.LevelToDestroyedActorsMap = LevelToDestroyedActorsMap = {}));
  }
});

// node_modules/@etothepii/satisfactory-file-parser/build/parser/satisfactory/save/toc-blob.js
var require_toc_blob = __commonJS({
  "node_modules/@etothepii/satisfactory-file-parser/build/parser/satisfactory/save/toc-blob.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.TOCBlob = void 0;
    var parser_error_1 = require_parser_error();
    var SaveComponent_1 = require_SaveComponent();
    var SaveEntity_1 = require_SaveEntity();
    var level_to_destroyed_actors_map_1 = require_level_to_destroyed_actors_map();
    var object_references_list_1 = require_object_references_list();
    var save_custom_version_1 = require_save_custom_version();
    var TOCBlob;
    (function(TOCBlob2) {
      function SkipOver(reader) {
        const tocBlobBinaryLength = reader.readInt32();
        if (reader.context.saveVersion.header >= save_custom_version_1.SaveCustomVersion.UnrealEngine5) {
          reader.readInt32Zero();
        }
        const posBeforeTOCBlob = reader.getBufferPosition();
        reader.skipBytes(tocBlobBinaryLength);
        return {
          position: posBeforeTOCBlob,
          length: tocBlobBinaryLength
        };
      }
      TOCBlob2.SkipOver = SkipOver;
      function Read(reader, objectsList) {
        let countObjectHeaders = reader.readInt32();
        const batchSize = 1e4;
        let readObjectHeadersCount = 0;
        while (readObjectHeadersCount < countObjectHeaders) {
          objectsList.push(...ReadNObjectHeaders(reader, Math.min(batchSize, countObjectHeaders - readObjectHeadersCount)));
          readObjectHeadersCount += Math.min(batchSize, countObjectHeaders - readObjectHeadersCount);
        }
      }
      TOCBlob2.Read = Read;
      function ReadNObjectHeaders(reader, count) {
        let objects = [];
        let objectsRead = 0;
        for (; objectsRead < count; objectsRead++) {
          let obj;
          let objectType = reader.readInt32();
          switch (objectType) {
            case SaveEntity_1.SaveEntity.TypeID:
              obj = new SaveEntity_1.SaveEntity("", "", "", "");
              SaveEntity_1.SaveEntity.ParseHeader(reader, obj);
              break;
            case SaveComponent_1.SaveComponent.TypeID:
              obj = new SaveComponent_1.SaveComponent("", "", "", "");
              SaveComponent_1.SaveComponent.ParseHeader(reader, obj);
              break;
            default:
              throw new parser_error_1.CorruptSaveError("Unknown object type" + objectType);
          }
          objects.push(obj);
        }
        return objects;
      }
      TOCBlob2.ReadNObjectHeaders = ReadNObjectHeaders;
      function Write(writer, level, isPersistentLevel) {
        const lenIndicatorTOCBlob = writer.getBufferPosition();
        writer.writeInt32(0);
        if (writer.context.saveVersion.header >= save_custom_version_1.SaveCustomVersion.UnrealEngine5) {
          writer.writeInt32Zero();
        }
        const start = writer.getBufferPosition();
        SerializeAllObjectHeaders(writer, level.objects);
        if (level.writesDestroyedActorsInTOCBlob) {
          if (isPersistentLevel) {
            level_to_destroyed_actors_map_1.LevelToDestroyedActorsMap.write(writer, level.destroyedActorsMap ?? {});
          } else if (!isPersistentLevel) {
            object_references_list_1.ObjectReferencesList.SerializeList(writer, level.collectables ?? []);
          }
        }
        writer.writeBinarySizeFromPosition(lenIndicatorTOCBlob, start);
      }
      TOCBlob2.Write = Write;
      function SerializeAllObjectHeaders(writer, objects) {
        writer.writeInt32(objects.length);
        for (const obj of objects) {
          switch (obj.type) {
            case "SaveEntity":
              writer.writeInt32(SaveEntity_1.SaveEntity.TypeID);
              SaveEntity_1.SaveEntity.SerializeHeader(writer, obj);
              break;
            case "SaveComponent":
              writer.writeInt32(SaveComponent_1.SaveComponent.TypeID);
              SaveComponent_1.SaveComponent.SerializeHeader(writer, obj);
              break;
            default:
              throw new parser_error_1.UnimplementedError(`Unknown object type ${obj.type}. Not implemented.`);
              break;
          }
        }
      }
      TOCBlob2.SerializeAllObjectHeaders = SerializeAllObjectHeaders;
    })(TOCBlob || (exports2.TOCBlob = TOCBlob = {}));
  }
});

// node_modules/@etothepii/satisfactory-file-parser/build/parser/satisfactory/blueprint/blueprint-reader.js
var require_blueprint_reader = __commonJS({
  "node_modules/@etothepii/satisfactory-file-parser/build/parser/satisfactory/blueprint/blueprint-reader.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.BlueprintConfigReader = exports2.BlueprintReader = void 0;
    var alignment_enum_1 = require_alignment_enum();
    var context_reader_1 = require_context_reader();
    var hierarchical_version_context_1 = require_hierarchical_version_context();
    var parser_error_1 = require_parser_error();
    var EUnrealEngineObjectUE5Version_1 = require_EUnrealEngineObjectUE5Version();
    var save_body_chunks_1 = require_save_body_chunks();
    var toc_blob_1 = require_toc_blob();
    var SaveComponent_1 = require_SaveComponent();
    var SaveEntity_1 = require_SaveEntity();
    var BlueprintReader = class _BlueprintReader extends context_reader_1.ContextReader {
      constructor(bluePrintBuffer) {
        super(bluePrintBuffer, alignment_enum_1.Alignment.LITTLE_ENDIAN);
        this.compressionInfo = {
          packageFileTag: 0,
          maxUncompressedChunkContentSize: 0,
          chunkHeaderVersion: save_body_chunks_1.SaveBodyChunks.HEADER_V2
        };
        this.context.packageFileVersionUE5 = hierarchical_version_context_1.HierarchyVersion.CreateOnHeader(EUnrealEngineObjectUE5Version_1.EUnrealEngineObjectUE5Version.INITIAL_VERSION);
      }
      inflateChunks() {
        const result = save_body_chunks_1.SaveBodyChunks.DecompressChunks(this.fileBuffer.slice(this.currentByte), this.alignment);
        this.compressionInfo = result.compressionInfo;
        this.currentByte = 0;
        this.fileBuffer = result.uncompressedData.buffer;
        this.maxByte = this.fileBuffer.byteLength;
        this.bufferView = new DataView(this.fileBuffer);
        const totalBodyRestSize = this.readInt32();
        if (result.uncompressedData.byteLength !== totalBodyRestSize + 4) {
          throw new parser_error_1.CorruptBlueprintError(`Possibly corrupt. Indicated size of total blueprint body (${totalBodyRestSize + 4}) does not match the uncompressed real size of ${result.uncompressedData.byteLength}.`);
        }
        return {
          inflatedData: this.fileBuffer
        };
      }
      static ParseObjects(reader) {
        const objectHeadersBinarySize = reader.readInt32();
        let objects = [];
        toc_blob_1.TOCBlob.Read(reader, objects);
        const someChecksumThing = reader.readInt32();
        _BlueprintReader.ReadBlueprintObjectContents(reader, objects, 0);
        reader.getBufferPosition();
        return objects;
      }
      static ReadBlueprintObjectContents(reader, objectsList, buildVersion) {
        const countEntities = reader.readInt32();
        for (let i = 0; i < countEntities; i++) {
          const len = reader.readInt32();
          if (len === 0) {
            throw new parser_error_1.CorruptSaveError(`check number is a wrong value (${len}). This normally indicates a corrupt entity or blueprint.`);
          }
          const obj = objectsList[i];
          if ((0, SaveEntity_1.isSaveEntity)(obj)) {
            SaveEntity_1.SaveEntity.ParseData(obj, len, reader, obj.typePath);
          } else if ((0, SaveComponent_1.isSaveComponent)(obj)) {
            SaveComponent_1.SaveComponent.ParseData(obj, len, reader, obj.typePath);
          }
        }
      }
    };
    exports2.BlueprintReader = BlueprintReader;
    var BlueprintConfigReader = class extends context_reader_1.ContextReader {
      constructor(bluePrintConfigBuffer) {
        super(bluePrintConfigBuffer, alignment_enum_1.Alignment.LITTLE_ENDIAN);
        this.bluePrintConfigBuffer = bluePrintConfigBuffer;
        this.context.packageFileVersionUE5 = hierarchical_version_context_1.HierarchyVersion.CreateOnHeader(EUnrealEngineObjectUE5Version_1.EUnrealEngineObjectUE5Version.INITIAL_VERSION);
      }
    };
    exports2.BlueprintConfigReader = BlueprintConfigReader;
  }
});

// node_modules/@etothepii/satisfactory-file-parser/build/parser/byte/byte-writer.class.js
var require_byte_writer_class = __commonJS({
  "node_modules/@etothepii/satisfactory-file-parser/build/parser/byte/byte-writer.class.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.ByteWriter = void 0;
    var alignment_enum_1 = require_alignment_enum();
    var ByteWriter = class _ByteWriter {
      constructor(alignment, bufferSize = 500) {
        this.getBufferPosition = () => this.currentByte;
        this.getBufferSlice = (start, end) => this.bufferArray.slice(start, end);
        this.getBufferLength = () => this.bufferArray.byteLength;
        this.getBufferProgress = () => this.currentByte / this.bufferArray.byteLength;
        this.alignment = alignment;
        this.bufferArray = new ArrayBuffer(bufferSize);
        this.bufferView = new DataView(this.bufferArray);
        this.currentByte = 0;
      }
      skipBytes(count = 1) {
        this.extendBufferIfNeeded(count);
        this.currentByte += count;
      }
      jumpTo(pos2) {
        const count = pos2 - this.getBufferPosition();
        this.skipBytes(count);
      }
      writeByte(value) {
        this.extendBufferIfNeeded(1);
        this.bufferView.setUint8(this.currentByte, value);
        this.currentByte += 1;
      }
      writeBytesArray(bytes) {
        this.writeBytes(new Uint8Array(bytes));
      }
      writeBytes(bytes) {
        this.extendBufferIfNeeded(bytes.length);
        bytes.forEach((byte) => this.bufferView.setUint8(this.currentByte++, byte));
      }
      hexStringRepresentationToBytes(hex, hexSeparator = " ") {
        const cleanHex = hex.split(hexSeparator).join("").replace(/\s+/g, "");
        const bytes = Array.from({ length: cleanHex.length / 2 }, (_, i) => parseInt(cleanHex.slice(i * 2, i * 2 + 2), 16));
        return bytes;
      }
      writeHex(hex, hexSeparator = " ") {
        this.writeBytesArray(this.hexStringRepresentationToBytes(hex, hexSeparator));
      }
      writeInt8(value) {
        this.extendBufferIfNeeded(1);
        this.bufferView.setInt8(this.currentByte, value);
        this.currentByte += 1;
      }
      writeUint8(value) {
        this.writeByte(value);
      }
      writeInt16(value) {
        this.extendBufferIfNeeded(2);
        this.bufferView.setInt16(this.currentByte, value, this.alignment === alignment_enum_1.Alignment.LITTLE_ENDIAN);
        this.currentByte += 2;
      }
      writeUint16(value) {
        this.extendBufferIfNeeded(2);
        this.bufferView.setUint16(this.currentByte, value, this.alignment === alignment_enum_1.Alignment.LITTLE_ENDIAN);
        this.currentByte += 2;
      }
      writeInt32(value) {
        this.extendBufferIfNeeded(4);
        this.bufferView.setInt32(this.currentByte, value, this.alignment === alignment_enum_1.Alignment.LITTLE_ENDIAN);
        this.currentByte += 4;
      }
      writeInt32Zero() {
        this.writeInt32(0);
      }
      writeUint32(value) {
        this.extendBufferIfNeeded(4);
        this.bufferView.setUint32(this.currentByte, value, this.alignment === alignment_enum_1.Alignment.LITTLE_ENDIAN);
        this.currentByte += 4;
      }
      writeInt64(value) {
        this.extendBufferIfNeeded(8);
        this.bufferView.setBigInt64(this.currentByte, value, this.alignment === alignment_enum_1.Alignment.LITTLE_ENDIAN);
        this.currentByte += 8;
      }
      writeUint64(value) {
        this.extendBufferIfNeeded(8);
        this.bufferView.setBigUint64(this.currentByte, value, this.alignment === alignment_enum_1.Alignment.LITTLE_ENDIAN);
        this.currentByte += 8;
      }
      writeFloat32(value) {
        this.extendBufferIfNeeded(4);
        this.bufferView.setFloat32(this.currentByte, value, this.alignment === alignment_enum_1.Alignment.LITTLE_ENDIAN);
        this.currentByte += 4;
      }
      writeDouble(value) {
        this.extendBufferIfNeeded(8);
        this.bufferView.setFloat64(this.currentByte, value, this.alignment === alignment_enum_1.Alignment.LITTLE_ENDIAN);
        this.currentByte += 8;
      }
      writeString(value) {
        if (value.length === 0) {
          this.writeInt32(0);
          return;
        }
        if (_ByteWriter.IsASCIICompatible(value)) {
          this.writeInt32(value.length + 1);
          for (let i = 0; i < value.length; i++) {
            this.writeByte(value.charCodeAt(i));
          }
          this.writeUint8(0);
        } else {
          this.writeInt32(-value.length - 1);
          for (let i = 0; i < value.length; i++) {
            this.writeUint16(value.charCodeAt(i));
          }
          this.writeUint16(0);
        }
      }
      writeBinarySizeFromPosition(lenIndicatorPos, start) {
        const after = this.getBufferPosition();
        const writtenBytes = after - start;
        this.jumpTo(lenIndicatorPos);
        this.writeInt32(writtenBytes);
        this.jumpTo(after);
      }
      writeInt32At(position, value) {
        const here = this.getBufferPosition();
        this.jumpTo(position);
        this.writeInt32(value);
        this.jumpTo(here);
      }
      extendBufferIfNeeded(countNeededBytes, factor = 1.5) {
        if (this.currentByte + countNeededBytes > this.bufferView.byteLength) {
          this.bufferArray = _ByteWriter.AppendBuffer(this.bufferArray, new ArrayBuffer(factor * this.bufferArray.byteLength));
          this.bufferView = new DataView(this.bufferArray);
        }
      }
      truncateBuffer() {
        this.bufferArray = this.bufferArray.slice(0, this.currentByte);
      }
      endWriting() {
        this.truncateBuffer();
        return this.bufferArray;
      }
      static ToInt32(num) {
        return new Uint8Array([
          (num & 4278190080) >> 24,
          (num & 16711680) >> 16,
          (num & 65280) >> 8,
          num & 255
        ]);
      }
      static AppendBuffer(buffer1, buffer2) {
        var tmp = new Uint8Array(buffer1.byteLength + buffer2.byteLength);
        tmp.set(new Uint8Array(buffer1), 0);
        tmp.set(new Uint8Array(buffer2), buffer1.byteLength);
        return tmp.buffer;
      }
    };
    exports2.ByteWriter = ByteWriter;
    ByteWriter.IsASCIICompatible = (value) => /^[\x00-\x7F]*$/.test(value);
  }
});

// node_modules/@etothepii/satisfactory-file-parser/build/parser/context/context-writer.js
var require_context_writer = __commonJS({
  "node_modules/@etothepii/satisfactory-file-parser/build/parser/context/context-writer.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.ContextWriter = void 0;
    var byte_writer_class_1 = require_byte_writer_class();
    var ContextWriter = class extends byte_writer_class_1.ByteWriter {
      constructor() {
        super(...arguments);
        this.context = {};
      }
    };
    exports2.ContextWriter = ContextWriter;
  }
});

// node_modules/@etothepii/satisfactory-file-parser/build/parser/satisfactory/save/data-blob.js
var require_data_blob = __commonJS({
  "node_modules/@etothepii/satisfactory-file-parser/build/parser/satisfactory/save/data-blob.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.DataBlob = void 0;
    var hierarchical_version_context_1 = require_hierarchical_version_context();
    var parser_error_1 = require_parser_error();
    var SaveComponent_1 = require_SaveComponent();
    var SaveEntity_1 = require_SaveEntity();
    var FSaveObjectVersionData_1 = require_FSaveObjectVersionData();
    var save_custom_version_1 = require_save_custom_version();
    var DataBlob;
    (function(DataBlob2) {
      function SkipOver(reader) {
        const dataBlobBinaryLength = reader.readInt32();
        if (reader.context.saveVersion.header >= save_custom_version_1.SaveCustomVersion.UnrealEngine5) {
          reader.readInt32Zero();
        }
        const posBeforeDataBlob = reader.getBufferPosition();
        reader.skipBytes(dataBlobBinaryLength);
        return {
          position: posBeforeDataBlob,
          length: dataBlobBinaryLength
        };
      }
      DataBlob2.SkipOver = SkipOver;
      function Read(levelName, reader, objectsList, binaryLength, onProgressCallback) {
        const posBefore = reader.getBufferPosition();
        const countEntities = reader.readInt32();
        if (countEntities !== objectsList.length) {
          throw new Error(`possibly corrupt. entity count ${countEntities} does not equal object count of ${objectsList.length}`);
        }
        const batchSize = 1e4;
        let readObjectsCount = 0;
        let lastProgressReport = 0;
        while (readObjectsCount < countEntities) {
          ReadNObjectContents(reader, Math.min(batchSize, countEntities - readObjectsCount), objectsList, readObjectsCount);
          readObjectsCount += Math.min(batchSize, countEntities - readObjectsCount);
          if (readObjectsCount - lastProgressReport > batchSize) {
            onProgressCallback(reader.getBufferProgress(), `read object count [${readObjectsCount}/${countEntities}] in level ${levelName}`);
            lastProgressReport = readObjectsCount;
          }
        }
        const after = reader.getBufferPosition();
        if (after - posBefore !== binaryLength) {
          console.warn(`save seems corrupt. Level ${levelName} is not even obeying the object count checksum.`, levelName);
        }
      }
      DataBlob2.Read = Read;
      function ReadNObjectContents(reader, count, objects, objectListOffset = 0) {
        for (let i = 0; i < count; i++) {
          if (reader.context.saveVersion.level >= save_custom_version_1.SaveCustomVersion.IntroducedWorldPartition) {
            objects[i + objectListOffset].saveCustomVersion = reader.readInt32();
          }
          hierarchical_version_context_1.HierarchyVersion.SetOnObject(reader.context.saveVersion, objects[i + objectListOffset].saveCustomVersion);
          if (reader.context.saveVersion.level >= save_custom_version_1.SaveCustomVersion.IntroducedWorldPartition) {
            objects[i + objectListOffset].shouldMigrateObjectRefsToPersistent = reader.readInt32() >= 1;
          }
          const binarySize = reader.readInt32();
          const posBeforeObject = reader.getBufferPosition();
          reader.skipBytes(binarySize);
          if (reader.context.saveVersion.object >= save_custom_version_1.SaveCustomVersion.SerializeDataPackageVersionAndCustomVersions) {
            const shouldSerializePerObjectVersionData = reader.readInt32() === 1;
            if (shouldSerializePerObjectVersionData) {
              objects[i + objectListOffset].objectVersionData = FSaveObjectVersionData_1.FSaveObjectVersionData.read(reader);
            }
          }
          hierarchical_version_context_1.HierarchyVersion.SetOnObject(reader.context.packageFileVersionUE5, objects[i + objectListOffset].objectVersionData?.packageFileVersion.ue5Version);
          const posAfterObject = reader.getBufferPosition();
          reader.jumpTo(posBeforeObject);
          let after = reader.getBufferPosition();
          try {
            if ((0, SaveEntity_1.isSaveEntity)(objects[i + objectListOffset])) {
              SaveEntity_1.SaveEntity.ParseData(objects[i + objectListOffset], binarySize, reader, objects[i + objectListOffset].typePath);
            } else if ((0, SaveComponent_1.isSaveComponent)(objects[i + objectListOffset])) {
              SaveComponent_1.SaveComponent.ParseData(objects[i + objectListOffset], binarySize, reader, objects[i + objectListOffset].typePath);
            }
            after = reader.getBufferPosition();
            if (after - posBeforeObject !== binarySize) {
              throw new parser_error_1.CorruptSaveError(`Could not read entity ${objects[i + objectListOffset].instanceName}, as ${after - posBeforeObject} bytes were read, but ${binarySize} bytes were indicated.`);
            }
          } catch (error) {
            if (reader.context.throwErrors) {
              throw error;
            } else {
              console.warn(`Could not read object ${objects[i + objectListOffset].instanceName} of type ${objects[i + objectListOffset].typePath} as a whole. will be removed from level's object list.`);
              reader.skipBytes(posBeforeObject - reader.getBufferPosition() + binarySize);
              objects[i + objectListOffset] = null;
            }
          }
          reader.jumpTo(posAfterObject);
        }
      }
      DataBlob2.ReadNObjectContents = ReadNObjectContents;
      function Write(writer, objects, levelName) {
        const lenIndicatorEntities = writer.getBufferPosition();
        writer.writeInt32(0);
        if (writer.context.saveVersion.header >= save_custom_version_1.SaveCustomVersion.UnrealEngine5) {
          writer.writeInt32Zero();
        }
        const lenEntitiesStart = writer.getBufferPosition();
        writer.writeInt32(objects.length);
        for (const obj of objects) {
          hierarchical_version_context_1.HierarchyVersion.SetOnObject(writer.context.saveVersion, obj.saveCustomVersion);
          if (writer.context.saveVersion.level >= save_custom_version_1.SaveCustomVersion.IntroducedWorldPartition) {
            writer.writeInt32(obj.saveCustomVersion);
          }
          if (writer.context.saveVersion.level >= save_custom_version_1.SaveCustomVersion.IntroducedWorldPartition) {
            writer.writeInt32(obj.shouldMigrateObjectRefsToPersistent ? 1 : 0);
          }
          const lenReplacementPosition = writer.getBufferPosition();
          writer.writeInt32(0);
          let before = writer.getBufferPosition(), after = writer.getBufferPosition();
          if ((0, SaveEntity_1.isSaveEntity)(obj)) {
            SaveEntity_1.SaveEntity.SerializeData(writer, obj);
            after = writer.getBufferPosition();
          } else if ((0, SaveComponent_1.isSaveComponent)(obj)) {
            SaveComponent_1.SaveComponent.SerializeData(writer, obj);
            after = writer.getBufferPosition();
          }
          hierarchical_version_context_1.HierarchyVersion.SetOnObject(writer.context.packageFileVersionUE5, obj.objectVersionData?.packageFileVersion.ue5Version);
          if (writer.context.saveVersion.object >= save_custom_version_1.SaveCustomVersion.SerializeDataPackageVersionAndCustomVersions) {
            writer.writeInt32(obj.objectVersionData !== void 0 ? 1 : 0);
            if (obj.objectVersionData !== void 0) {
              FSaveObjectVersionData_1.FSaveObjectVersionData.write(writer, obj.objectVersionData);
            }
          }
          writer.writeInt32At(lenReplacementPosition, after - before);
        }
        const lenEntitiesEnd = writer.getBufferPosition();
        writer.writeInt32At(lenIndicatorEntities, lenEntitiesEnd - lenEntitiesStart);
      }
      DataBlob2.Write = Write;
    })(DataBlob || (exports2.DataBlob = DataBlob = {}));
  }
});

// node_modules/@etothepii/satisfactory-file-parser/build/parser/satisfactory/save/level.js
var require_level = __commonJS({
  "node_modules/@etothepii/satisfactory-file-parser/build/parser/satisfactory/save/level.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.Level = void 0;
    var hierarchical_version_context_1 = require_hierarchical_version_context();
    var FSaveObjectVersionData_1 = require_FSaveObjectVersionData();
    var data_blob_1 = require_data_blob();
    var level_to_destroyed_actors_map_1 = require_level_to_destroyed_actors_map();
    var object_references_list_1 = require_object_references_list();
    var save_custom_version_1 = require_save_custom_version();
    var toc_blob_1 = require_toc_blob();
    var Level;
    (function(Level2) {
      function Read(reader, levelName) {
        const level = {
          name: levelName,
          objects: [],
          collectables: [],
          writesDestroyedActorsInTOCBlob: false
        };
        const isPersistentLevel = reader.context.mapName === levelName;
        const tocBlobMarker = toc_blob_1.TOCBlob.SkipOver(reader);
        const dataBlobMarker = data_blob_1.DataBlob.SkipOver(reader);
        if (!isPersistentLevel) {
          if (reader.context.saveVersion.header >= save_custom_version_1.SaveCustomVersion.SerializePerStreamableLevelTOCVersion) {
            level.saveCustomVersion = reader.readInt32();
          }
        }
        if (isPersistentLevel) {
          level.destroyedActorsMap = level_to_destroyed_actors_map_1.LevelToDestroyedActorsMap.read(reader);
        } else {
          level.collectables = object_references_list_1.ObjectReferencesList.ReadList(reader);
          if (reader.context.saveVersion.header >= save_custom_version_1.SaveCustomVersion.SerializeDataPackageVersionAndCustomVersions) {
            const shouldSerializePerObjectVersionData = reader.readInt32() >= 1;
            if (shouldSerializePerObjectVersionData) {
              level.objectVersionData = FSaveObjectVersionData_1.FSaveObjectVersionData.read(reader);
            }
          }
        }
        hierarchical_version_context_1.HierarchyVersion.SetOnLevel(reader.context.saveVersion, level.saveCustomVersion);
        hierarchical_version_context_1.HierarchyVersion.SetOnLevel(reader.context.packageFileVersionUE5, level.objectVersionData?.packageFileVersion.ue5Version);
        const endOfLevelPosition = reader.getBufferPosition();
        reader.jumpTo(tocBlobMarker.position);
        toc_blob_1.TOCBlob.Read(reader, level.objects);
        let remainingSize = tocBlobMarker.length - (reader.getBufferPosition() - tocBlobMarker.position);
        if (remainingSize > 0) {
          if (isPersistentLevel) {
            level.destroyedActorsMap = level_to_destroyed_actors_map_1.LevelToDestroyedActorsMap.read(reader);
          } else {
            level.collectables = object_references_list_1.ObjectReferencesList.ReadList(reader);
          }
          level.writesDestroyedActorsInTOCBlob = true;
        }
        if (remainingSize < 0) {
          console.warn(`remaining size ${remainingSize} not > 0 in level ${level.name}. Save may be corrupt.`);
        }
        reader.jumpTo(dataBlobMarker.position);
        data_blob_1.DataBlob.Read(levelName, reader, level.objects, dataBlobMarker.length, reader.onProgressCallback);
        level.objects = level.objects.filter(Boolean);
        reader.jumpTo(endOfLevelPosition);
        return level;
      }
      Level2.Read = Read;
      function Serialize(writer, level) {
        hierarchical_version_context_1.HierarchyVersion.SetOnLevel(writer.context.saveVersion, level.saveCustomVersion);
        hierarchical_version_context_1.HierarchyVersion.SetOnLevel(writer.context.packageFileVersionUE5, level.objectVersionData?.packageFileVersion.ue5Version);
        const isPersistentLevel = writer.context.mapName === level.name;
        toc_blob_1.TOCBlob.Write(writer, level, isPersistentLevel);
        data_blob_1.DataBlob.Write(writer, level.objects, level.name);
        if (!isPersistentLevel) {
          if (writer.context.saveVersion.header >= save_custom_version_1.SaveCustomVersion.SerializePerStreamableLevelTOCVersion) {
            writer.writeInt32(level.saveCustomVersion ?? save_custom_version_1.SaveCustomVersion.SerializePerStreamableLevelTOCVersion);
          }
        }
        if (isPersistentLevel) {
          level_to_destroyed_actors_map_1.LevelToDestroyedActorsMap.write(writer, level.destroyedActorsMap ?? {});
        } else {
          object_references_list_1.ObjectReferencesList.SerializeList(writer, level.collectables);
          if (writer.context.saveVersion.header >= save_custom_version_1.SaveCustomVersion.SerializeDataPackageVersionAndCustomVersions) {
            writer.writeInt32(level.objectVersionData !== void 0 ? 1 : 0);
            if (level.objectVersionData !== void 0) {
              FSaveObjectVersionData_1.FSaveObjectVersionData.write(writer, level.objectVersionData);
            }
          }
        }
      }
      Level2.Serialize = Serialize;
    })(Level || (exports2.Level = Level = {}));
  }
});

// node_modules/@etothepii/satisfactory-file-parser/build/parser/satisfactory/save/save-writer.js
var require_save_writer = __commonJS({
  "node_modules/@etothepii/satisfactory-file-parser/build/parser/satisfactory/save/save-writer.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.SaveWriter = void 0;
    var alignment_enum_1 = require_alignment_enum();
    var context_writer_1 = require_context_writer();
    var hierarchical_version_context_1 = require_hierarchical_version_context();
    var parser_error_1 = require_parser_error();
    var EUnrealEngineObjectUE5Version_1 = require_EUnrealEngineObjectUE5Version();
    var level_1 = require_level();
    var save_body_chunks_1 = require_save_body_chunks();
    var SaveWriter = class _SaveWriter extends context_writer_1.ContextWriter {
      constructor() {
        super(alignment_enum_1.Alignment.LITTLE_ENDIAN);
        this.context.packageFileVersionUE5 = hierarchical_version_context_1.HierarchyVersion.CreateOnHeader(EUnrealEngineObjectUE5Version_1.EUnrealEngineObjectUE5Version.INITIAL_VERSION);
      }
      static WriteLevels(writer, save) {
        writer.writeInt32(Object.keys(save.levels).length - 1);
        for (const level of Object.values(save.levels)) {
          if (level.name !== save.header.mapName) {
            writer.writeString(level.name);
          }
          level_1.Level.Serialize(writer, level);
        }
      }
      static GenerateCompressedChunksFromData(bufferArray, compressionInfo, blueprintOrSave, onBinaryBeforeCompressing, onChunk, alignment = alignment_enum_1.Alignment.LITTLE_ENDIAN) {
        return save_body_chunks_1.SaveBodyChunks.CompressDataIntoChunks(bufferArray, compressionInfo, blueprintOrSave, onBinaryBeforeCompressing, onChunk, alignment);
      }
      generateChunks(compressionInfo, posAfterHeader, onBinaryBeforeCompressing, onHeader, onChunk) {
        if (posAfterHeader <= 0) {
          throw new parser_error_1.ParserError("ParserError", "Seems like this buffer has no header. Please write the header first before you can generate chunks.");
        }
        const header = new Uint8Array(this.bufferArray.slice(0, posAfterHeader));
        onHeader(header);
        this.bufferArray = this.bufferArray.slice(posAfterHeader);
        const chunkSummary = _SaveWriter.GenerateCompressedChunksFromData(this.bufferArray, compressionInfo, "save", onBinaryBeforeCompressing, onChunk, this.alignment);
        return chunkSummary;
      }
    };
    exports2.SaveWriter = SaveWriter;
  }
});

// node_modules/@etothepii/satisfactory-file-parser/build/parser/satisfactory/blueprint/blueprint-writer.js
var require_blueprint_writer = __commonJS({
  "node_modules/@etothepii/satisfactory-file-parser/build/parser/satisfactory/blueprint/blueprint-writer.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.BlueprintConfigWriter = exports2.BlueprintWriter = void 0;
    var alignment_enum_1 = require_alignment_enum();
    var context_writer_1 = require_context_writer();
    var hierarchical_version_context_1 = require_hierarchical_version_context();
    var parser_error_1 = require_parser_error();
    var EUnrealEngineObjectUE5Version_1 = require_EUnrealEngineObjectUE5Version();
    var save_writer_1 = require_save_writer();
    var toc_blob_1 = require_toc_blob();
    var SaveComponent_1 = require_SaveComponent();
    var SaveEntity_1 = require_SaveEntity();
    var BlueprintWriter = class _BlueprintWriter extends context_writer_1.ContextWriter {
      constructor() {
        super(alignment_enum_1.Alignment.LITTLE_ENDIAN);
        this.context.packageFileVersionUE5 = hierarchical_version_context_1.HierarchyVersion.CreateOnHeader(EUnrealEngineObjectUE5Version_1.EUnrealEngineObjectUE5Version.INITIAL_VERSION);
      }
      generateChunks(compressionInfo, posAfterHeader, options) {
        if (posAfterHeader <= 0) {
          throw new parser_error_1.ParserError("ParserError", "seems like this buffer has no header. Please write the header first before you can generate chunks.");
        }
        const header = new Uint8Array(this.bufferArray.slice(0, posAfterHeader));
        if (options.onHeader !== void 0) {
          options.onHeader(header);
        }
        this.bufferArray = this.bufferArray.slice(posAfterHeader);
        const chunkSummary = save_writer_1.SaveWriter.GenerateCompressedChunksFromData(this.bufferArray, compressionInfo, "blueprint", options.onBinaryBeforeCompressing ?? (() => {
        }), options.onChunk ?? (() => {
        }), this.alignment);
        return chunkSummary;
      }
      static SerializeObjects(writer, objects) {
        const headersLenIndicator = writer.getBufferPosition();
        writer.writeInt32(0);
        toc_blob_1.TOCBlob.SerializeAllObjectHeaders(writer, objects);
        writer.writeBinarySizeFromPosition(headersLenIndicator, headersLenIndicator + 4);
        _BlueprintWriter.SerializeObjectContents(writer, objects);
      }
      static SerializeObjectContents(writer, objects) {
        const lenIndicatorEntities = writer.getBufferPosition();
        writer.writeInt32(0);
        writer.writeInt32(objects.length);
        for (const obj of objects) {
          const lenReplacementPosition = writer.getBufferPosition();
          writer.writeInt32(0);
          if ((0, SaveEntity_1.isSaveEntity)(obj)) {
            SaveEntity_1.SaveEntity.SerializeData(writer, obj);
          } else if ((0, SaveComponent_1.isSaveComponent)(obj)) {
            SaveComponent_1.SaveComponent.SerializeData(writer, obj);
          }
          writer.writeBinarySizeFromPosition(lenReplacementPosition, lenReplacementPosition + 4);
        }
        writer.writeBinarySizeFromPosition(lenIndicatorEntities, lenIndicatorEntities + 4);
      }
    };
    exports2.BlueprintWriter = BlueprintWriter;
    var BlueprintConfigWriter = class extends context_writer_1.ContextWriter {
      constructor() {
        super(alignment_enum_1.Alignment.LITTLE_ENDIAN);
      }
    };
    exports2.BlueprintConfigWriter = BlueprintConfigWriter;
  }
});

// node_modules/@etothepii/satisfactory-file-parser/build/parser/satisfactory/save/satisfactory-save.js
var require_satisfactory_save = __commonJS({
  "node_modules/@etothepii/satisfactory-file-parser/build/parser/satisfactory/save/satisfactory-save.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.SatisfactorySave = void 0;
    var SatisfactorySave = class {
      constructor(name2, header) {
        this.saveBodyValidation = { grids: {} };
        this.levels = {};
        this.name = name2;
        this.header = header;
        if (header.saveName !== void 0) {
          this.name = header.saveName;
        }
      }
    };
    exports2.SatisfactorySave = SatisfactorySave;
  }
});

// node_modules/@etothepii/satisfactory-file-parser/build/parser/satisfactory/types/structs/MD5Hash.js
var require_MD5Hash = __commonJS({
  "node_modules/@etothepii/satisfactory-file-parser/build/parser/satisfactory/types/structs/MD5Hash.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.MD5Hash = void 0;
    var MD5Hash;
    (function(MD5Hash2) {
      MD5Hash2.read = (reader) => {
        const md5Hash = { isValid: false };
        md5Hash.isValid = reader.readInt32() === 1;
        if (md5Hash.isValid) {
          md5Hash.hash = Array.from(reader.readBytes(16));
        }
        return md5Hash;
      };
      MD5Hash2.write = (writer, md5Hash) => {
        writer.writeInt32(md5Hash.isValid ? 1 : 0);
        if (md5Hash.isValid) {
          writer.writeBytesArray(md5Hash.hash);
        }
      };
    })(MD5Hash || (exports2.MD5Hash = MD5Hash = {}));
  }
});

// node_modules/@etothepii/satisfactory-file-parser/build/parser/satisfactory/save/save-header-type.js
var require_save_header_type = __commonJS({
  "node_modules/@etothepii/satisfactory-file-parser/build/parser/satisfactory/save/save-header-type.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.SaveHeaderType = void 0;
    var SaveHeaderType;
    (function(SaveHeaderType2) {
      SaveHeaderType2[SaveHeaderType2["InitialVersion"] = 0] = "InitialVersion";
      SaveHeaderType2[SaveHeaderType2["PrepareForLoadingMaps"] = 1] = "PrepareForLoadingMaps";
      SaveHeaderType2[SaveHeaderType2["AddedSessionId"] = 2] = "AddedSessionId";
      SaveHeaderType2[SaveHeaderType2["AddedPlayDuration"] = 3] = "AddedPlayDuration";
      SaveHeaderType2[SaveHeaderType2["SessionIDStringAndSaveTimeAdded"] = 4] = "SessionIDStringAndSaveTimeAdded";
      SaveHeaderType2[SaveHeaderType2["AddedSessionVisibility"] = 5] = "AddedSessionVisibility";
      SaveHeaderType2[SaveHeaderType2["LookAtTheComment"] = 6] = "LookAtTheComment";
      SaveHeaderType2[SaveHeaderType2["UE425EngineUpdate"] = 7] = "UE425EngineUpdate";
      SaveHeaderType2[SaveHeaderType2["AddedModdingParams"] = 8] = "AddedModdingParams";
      SaveHeaderType2[SaveHeaderType2["UE426EngineUpdate"] = 9] = "UE426EngineUpdate";
      SaveHeaderType2[SaveHeaderType2["AddedSaveIdentifier"] = 10] = "AddedSaveIdentifier";
      SaveHeaderType2[SaveHeaderType2["AddedWorldPartitionSupport"] = 11] = "AddedWorldPartitionSupport";
      SaveHeaderType2[SaveHeaderType2["AddedSaveModificationChecksum"] = 12] = "AddedSaveModificationChecksum";
      SaveHeaderType2[SaveHeaderType2["AddedIsCreativeModeEnabled"] = 13] = "AddedIsCreativeModeEnabled";
      SaveHeaderType2[SaveHeaderType2["AddedSaveName"] = 14] = "AddedSaveName";
      SaveHeaderType2[SaveHeaderType2["VersionPlusOne"] = 15] = "VersionPlusOne";
      SaveHeaderType2[SaveHeaderType2["LatestVersion"] = 14] = "LatestVersion";
    })(SaveHeaderType || (exports2.SaveHeaderType = SaveHeaderType = {}));
  }
});

// node_modules/@etothepii/satisfactory-file-parser/build/parser/satisfactory/save/save-reader.js
var require_save_reader = __commonJS({
  "node_modules/@etothepii/satisfactory-file-parser/build/parser/satisfactory/save/save-reader.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.SaveReader = exports2.DEFAULT_SATISFACTORY_CHUNK_HEADER_SIZE = void 0;
    var alignment_enum_1 = require_alignment_enum();
    var context_reader_1 = require_context_reader();
    var hierarchical_version_context_1 = require_hierarchical_version_context();
    var parser_error_1 = require_parser_error();
    var EUnrealEngineObjectUE5Version_1 = require_EUnrealEngineObjectUE5Version();
    var level_1 = require_level();
    var save_body_chunks_1 = require_save_body_chunks();
    var save_custom_version_1 = require_save_custom_version();
    exports2.DEFAULT_SATISFACTORY_CHUNK_HEADER_SIZE = 49;
    var SaveReader = class _SaveReader extends context_reader_1.ContextReader {
      constructor(fileBuffer, onProgressCallback = () => {
      }) {
        super(fileBuffer, alignment_enum_1.Alignment.LITTLE_ENDIAN);
        this.onProgressCallback = onProgressCallback;
        this.context.packageFileVersionUE5 = hierarchical_version_context_1.HierarchyVersion.CreateOnHeader(EUnrealEngineObjectUE5Version_1.EUnrealEngineObjectUE5Version.INITIAL_VERSION);
      }
      inflateChunks() {
        const result = save_body_chunks_1.SaveBodyChunks.DecompressChunks(this.fileBuffer.slice(this.currentByte), this.alignment);
        this.currentByte = 0;
        this.fileBuffer = result.uncompressedData.buffer;
        this.maxByte = this.fileBuffer.byteLength;
        this.bufferView = new DataView(this.fileBuffer);
        const totalBodyRestSize = this.readInt32();
        const extraBytes = this.context.saveVersion.header >= save_custom_version_1.SaveCustomVersion.UnrealEngine5 ? 8 : 4;
        if (result.uncompressedData.byteLength !== totalBodyRestSize + extraBytes) {
          throw new parser_error_1.CorruptSaveError(`Possibly corrupt. Indicated size of total save body (${totalBodyRestSize + extraBytes}) does not match the uncompressed real size of ${result.uncompressedData.byteLength}.`);
        }
        return {
          compressionInfo: result.compressionInfo
        };
      }
      readLevels() {
        if (!this.context.saveVersion || !this.context.saveHeaderType) {
          throw new parser_error_1.ParserError("ParserError", "Header and its context must be set before objects can be read.");
        }
        const approximateSaveVersion = _SaveReader.GetApproximateSaveVersion(this.context.saveVersion.header);
        if (approximateSaveVersion === "<U6") {
          throw new parser_error_1.UnsupportedVersionError("Game Version < U6 is not supported in the parser. Please save the file in a newer game version.");
        }
        const levels = {};
        const levelCount = this.readInt32();
        this.onProgressCallback(this.getBufferProgress(), `reading pack of ${levelCount + 1} levels.`);
        for (let i = 0; i <= levelCount; i++) {
          let levelSingleName = i === levelCount ? this.context.mapName : this.readString();
          if (i % 500 === 0) {
            this.onProgressCallback(this.getBufferProgress(), `reading level [${i + 1}/${levelCount + 1}] ${levelSingleName}`);
          }
          levels[levelSingleName] = level_1.Level.Read(this, levelSingleName);
        }
        return levels;
      }
    };
    exports2.SaveReader = SaveReader;
    SaveReader.EPOCH_TICKS = 621355968000000000n;
    SaveReader.GetApproximateSaveVersion = (saveVersion) => {
      if (SaveReader.IsGameVersionAtLeast_U1_2(saveVersion)) {
        return "U1.2+";
      } else if (SaveReader.IsGameVersionAtLeast_U1_1(saveVersion)) {
        return "U1.1";
      } else if (SaveReader.IsGameVersionAtLeast_U1(saveVersion)) {
        return "U1.0";
      } else if (SaveReader.IsGameVersionAtLeast_U8(saveVersion)) {
        return "U8";
      } else if (SaveReader.IsGameVersionAtLeast_U6_U7(saveVersion)) {
        return "U6/U7";
      } else {
        return "<U6";
      }
    };
    SaveReader.IsGameVersionAtLeast_U1_2 = (saveVersion) => saveVersion >= save_custom_version_1.SaveCustomVersion.FixNewPlayerInfoHandleSerializationFormat;
    SaveReader.IsGameVersionAtLeast_U1_1 = (saveVersion) => saveVersion >= save_custom_version_1.SaveCustomVersion.SerializePerStreamableLevelTOCVersion;
    SaveReader.IsGameVersionAtLeast_U1 = (saveVersion) => saveVersion >= save_custom_version_1.SaveCustomVersion.Version1;
    SaveReader.IsGameVersionAtLeast_U8 = (saveVersion) => saveVersion >= save_custom_version_1.SaveCustomVersion.UnrealEngine5;
    SaveReader.IsGameVersionAtLeast_U6_U7 = (saveVersion) => saveVersion >= save_custom_version_1.SaveCustomVersion.AddedSublevelStreaming;
  }
});

// node_modules/@etothepii/satisfactory-file-parser/build/parser/satisfactory/save/satisfactory-save-header.js
var require_satisfactory_save_header = __commonJS({
  "node_modules/@etothepii/satisfactory-file-parser/build/parser/satisfactory/save/satisfactory-save-header.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.SatisfactorySaveHeader = void 0;
    var hierarchical_version_context_1 = require_hierarchical_version_context();
    var parser_error_1 = require_parser_error();
    var MD5Hash_1 = require_MD5Hash();
    var save_custom_version_1 = require_save_custom_version();
    var save_header_type_1 = require_save_header_type();
    var save_reader_1 = require_save_reader();
    var SatisfactorySaveHeader;
    (function(SatisfactorySaveHeader2) {
      SatisfactorySaveHeader2.Parse = (reader) => {
        const header = {
          saveHeaderType: 0,
          saveVersion: 0,
          buildVersion: 0,
          mapName: "DEFAULT",
          mapOptions: "",
          sessionName: "",
          playDurationSeconds: 0,
          saveDateTime: "0",
          sessionVisibility: 0
        };
        header.saveHeaderType = reader.readInt32();
        header.saveVersion = reader.readInt32();
        header.buildVersion = reader.readInt32();
        if (header.saveHeaderType >= save_header_type_1.SaveHeaderType.AddedSaveName) {
          header.saveName = reader.readString();
        }
        header.mapName = reader.readString();
        reader.context.mapName = header.mapName;
        header.mapOptions = reader.readString();
        header.sessionName = reader.readString();
        header.playDurationSeconds = reader.readInt32();
        const rawSaveDateTimeInTicks = reader.readLong();
        const unixMilliseconds = (rawSaveDateTimeInTicks - save_reader_1.SaveReader.EPOCH_TICKS) / 10000n;
        header.saveDateTime = unixMilliseconds.toString();
        header.sessionVisibility = reader.readByte();
        if (header.saveHeaderType >= save_header_type_1.SaveHeaderType.UE425EngineUpdate) {
          header.fEditorObjectVersion = reader.readInt32();
        }
        if (header.saveHeaderType >= save_header_type_1.SaveHeaderType.AddedModdingParams) {
          header.rawModMetadataString = reader.readString();
          try {
            header.modMetadata = JSON.parse(header.rawModMetadataString);
          } catch (error) {
          }
          header.isModdedSave = reader.readInt32();
        }
        reader.context.saveHeaderType = header.saveHeaderType;
        reader.context.saveVersion = hierarchical_version_context_1.HierarchyVersion.CreateOnHeader(header.saveVersion);
        reader.context.buildVersion = header.buildVersion;
        reader.context.mods = Object.fromEntries(header.modMetadata?.Mods?.map((mod) => [mod.Reference, mod.Version]) ?? []);
        if (header.saveHeaderType >= save_header_type_1.SaveHeaderType.AddedSaveIdentifier) {
          header.saveIdentifier = reader.readString();
        }
        if (header.saveHeaderType >= save_header_type_1.SaveHeaderType.AddedWorldPartitionSupport) {
          header.partitionEnabledFlag = reader.readInt32() === 1;
        }
        if (header.saveHeaderType >= save_header_type_1.SaveHeaderType.AddedSaveModificationChecksum) {
          header.consistencyHashBytes = MD5Hash_1.MD5Hash.read(reader);
        }
        if (header.saveHeaderType >= save_header_type_1.SaveHeaderType.AddedIsCreativeModeEnabled) {
          header.creativeModeEnabled = reader.readInt32() == 1;
        }
        if (header.saveVersion < save_custom_version_1.SaveCustomVersion.SaveFileIsCompressed) {
          throw new parser_error_1.UnsupportedVersionError("The save version is too old to support encoding currently. Save in newer game version.");
        }
        return header;
      };
      SatisfactorySaveHeader2.Serialize = (writer, header) => {
        writer.writeInt32(header.saveHeaderType);
        writer.writeInt32(header.saveVersion);
        writer.writeInt32(header.buildVersion);
        if (header.saveHeaderType >= save_header_type_1.SaveHeaderType.AddedSaveName) {
          writer.writeString(header.saveName ?? "");
        }
        writer.writeString(header.mapName);
        writer.writeString(header.mapOptions);
        writer.writeString(header.sessionName);
        writer.writeInt32(header.playDurationSeconds);
        writer.writeInt64(BigInt(header.saveDateTime) * 10000n + save_reader_1.SaveReader.EPOCH_TICKS);
        writer.writeByte(header.sessionVisibility);
        if (header.saveHeaderType >= save_header_type_1.SaveHeaderType.UE425EngineUpdate) {
          writer.writeInt32(header.fEditorObjectVersion);
        }
        if (header.saveHeaderType >= save_header_type_1.SaveHeaderType.AddedModdingParams) {
          if (header.modMetadata) {
            writer.writeString(JSON.stringify(header.modMetadata));
          } else {
            writer.writeString(header.rawModMetadataString);
          }
          writer.writeInt32(header.isModdedSave);
        }
        if (header.saveHeaderType >= save_header_type_1.SaveHeaderType.AddedSaveIdentifier) {
          writer.writeString(header.saveIdentifier);
        }
        if (header.saveHeaderType >= save_header_type_1.SaveHeaderType.AddedWorldPartitionSupport) {
          writer.writeInt32(header.partitionEnabledFlag ? 1 : 0);
        }
        if (header.saveHeaderType >= save_header_type_1.SaveHeaderType.AddedSaveModificationChecksum) {
          MD5Hash_1.MD5Hash.write(writer, header.consistencyHashBytes);
        }
        if (header.saveHeaderType >= save_header_type_1.SaveHeaderType.AddedIsCreativeModeEnabled) {
          writer.writeInt32(header.creativeModeEnabled ? 1 : 0);
        }
        if (header.saveVersion < save_custom_version_1.SaveCustomVersion.SaveFileIsCompressed) {
          throw new parser_error_1.UnsupportedVersionError("The save version is too old to be supported currently.");
        }
      };
    })(SatisfactorySaveHeader || (exports2.SatisfactorySaveHeader = SatisfactorySaveHeader = {}));
  }
});

// node_modules/@etothepii/satisfactory-file-parser/build/parser/satisfactory/types/structs/SaveBodyValidation.js
var require_SaveBodyValidation = __commonJS({
  "node_modules/@etothepii/satisfactory-file-parser/build/parser/satisfactory/types/structs/SaveBodyValidation.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.SaveBodyValidation = void 0;
    var SaveBodyValidation;
    (function(SaveBodyValidation2) {
      SaveBodyValidation2.Parse = (reader) => {
        const grids = {};
        const count = reader.readInt32();
        for (let i = 0; i < count; i++) {
          const gridName = reader.readString();
          const cellSize = reader.readInt32();
          const gridHash = reader.readUint32();
          grids[gridName] = { children: {}, cellSize, gridHash };
          const childrenCount = reader.readUint32();
          for (let i2 = 0; i2 < childrenCount; i2++) {
            const levelInstanceName = reader.readString();
            const cellHash = reader.readUint32();
            grids[gridName].children[levelInstanceName] = cellHash;
          }
        }
        return {
          grids
        };
      };
      SaveBodyValidation2.Serialize = (writer, saveBodyValidation) => {
        writer.writeInt32(Object.entries(saveBodyValidation.grids).length);
        for (const gridEntry of Object.entries(saveBodyValidation.grids)) {
          writer.writeString(gridEntry[0]);
          writer.writeInt32(gridEntry[1].cellSize);
          writer.writeUint32(gridEntry[1].gridHash);
          writer.writeUint32(Object.values(gridEntry[1].children).length);
          for (const child of Object.entries(gridEntry[1].children)) {
            writer.writeString(child[0]);
            writer.writeUint32(child[1]);
          }
        }
      };
    })(SaveBodyValidation || (exports2.SaveBodyValidation = SaveBodyValidation = {}));
  }
});

// node_modules/@etothepii/satisfactory-file-parser/build/parser/parser.js
var require_parser = __commonJS({
  "node_modules/@etothepii/satisfactory-file-parser/build/parser/parser.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.Parser = void 0;
    var hierarchical_version_context_1 = require_hierarchical_version_context();
    var parser_error_1 = require_parser_error();
    var blueprint_config_1 = require_blueprint_config();
    var blueprint_header_1 = require_blueprint_header();
    var blueprint_reader_1 = require_blueprint_reader();
    var blueprint_writer_1 = require_blueprint_writer();
    var satisfactory_save_1 = require_satisfactory_save();
    var satisfactory_save_header_1 = require_satisfactory_save_header();
    var save_custom_version_1 = require_save_custom_version();
    var save_reader_1 = require_save_reader();
    var save_writer_1 = require_save_writer();
    var FSaveObjectVersionData_1 = require_FSaveObjectVersionData();
    var ObjectReference_1 = require_ObjectReference();
    var SaveBodyValidation_1 = require_SaveBodyValidation();
    var Parser = class {
      static ParseSave(name2, bytes, options) {
        const reader = new save_reader_1.SaveReader(bytes, options?.onProgressCallback);
        reader.context.throwErrors = options?.throwErrors !== void 0 ? options.throwErrors : false;
        const header = satisfactory_save_header_1.SatisfactorySaveHeader.Parse(reader);
        const save = new satisfactory_save_1.SatisfactorySave(name2, header);
        const roughSaveVersion = save_reader_1.SaveReader.GetApproximateSaveVersion(header.saveVersion);
        if (roughSaveVersion === "<U6") {
          throw new parser_error_1.UnsupportedVersionError("Game Version < U6 is not supported in the parser. Please save the file in a newer game version.");
        }
        const inflateResult = reader.inflateChunks();
        save.compressionInfo = inflateResult.compressionInfo;
        if (options?.onDecompressedSaveBody !== void 0) {
          options.onDecompressedSaveBody(reader.getBuffer());
        }
        if (reader.context.saveVersion.header >= save_custom_version_1.SaveCustomVersion.UnrealEngine5) {
          reader.readInt32();
        }
        if (reader.context.saveVersion.header >= save_custom_version_1.SaveCustomVersion.SerializeDataPackageVersionAndCustomVersions) {
          save.objectVersionData = FSaveObjectVersionData_1.FSaveObjectVersionData.read(reader);
          reader.context.packageFileVersionUE5 = hierarchical_version_context_1.HierarchyVersion.CreateOnHeader(save.objectVersionData.packageFileVersion.ue5Version);
        }
        if (reader.context.saveVersion.header >= save_custom_version_1.SaveCustomVersion.IntroducedWorldPartition) {
          save.saveBodyValidation = SaveBodyValidation_1.SaveBodyValidation.Parse(reader);
        }
        save.levels = reader.readLevels();
        if (reader.getBufferPosition() < reader.getBufferLength()) {
          const countUnresolvedWorldSaveData = reader.readInt32();
          if (countUnresolvedWorldSaveData) {
            save.unresolvedWorldSaveData = [];
            for (let i = 0; i < countUnresolvedWorldSaveData; i++) {
              save.unresolvedWorldSaveData.push(ObjectReference_1.ObjectReference.read(reader));
            }
          }
        }
        reader.onProgressCallback(reader.getBufferProgress(), "finished parsing.");
        return save;
      }
      static WriteSave(save, onHeader, onChunk, options) {
        const writer = new save_writer_1.SaveWriter();
        writer.context.saveHeaderType = save.header.saveHeaderType;
        writer.context.saveVersion = hierarchical_version_context_1.HierarchyVersion.CreateOnHeader(save.header.saveVersion);
        writer.context.buildVersion = save.header.buildVersion;
        writer.context.mapName = save.header.mapName;
        writer.context.mods = Object.fromEntries(save.header.modMetadata?.Mods?.map((mod) => [mod.Reference, mod.Version]) ?? []);
        satisfactory_save_header_1.SatisfactorySaveHeader.Serialize(writer, save.header);
        const posAfterHeader = writer.getBufferPosition();
        if (writer.context.saveVersion.header >= save_custom_version_1.SaveCustomVersion.UnrealEngine5) {
          writer.writeInt32(0);
        }
        if (writer.context.saveVersion.header >= save_custom_version_1.SaveCustomVersion.SerializeDataPackageVersionAndCustomVersions) {
          FSaveObjectVersionData_1.FSaveObjectVersionData.write(writer, save.objectVersionData);
          writer.context.packageFileVersionUE5 = hierarchical_version_context_1.HierarchyVersion.CreateOnHeader(save.objectVersionData.packageFileVersion.ue5Version);
        }
        if (writer.context.saveVersion.header >= save_custom_version_1.SaveCustomVersion.IntroducedWorldPartition) {
          SaveBodyValidation_1.SaveBodyValidation.Serialize(writer, save.saveBodyValidation);
        }
        save_writer_1.SaveWriter.WriteLevels(writer, save);
        writer.writeInt32(save.unresolvedWorldSaveData?.length ?? 0);
        for (const actor of save.unresolvedWorldSaveData ?? []) {
          ObjectReference_1.ObjectReference.write(writer, actor);
        }
        writer.endWriting();
        const chunkSummary = writer.generateChunks(save.compressionInfo, posAfterHeader, options?.onBinaryBeforeCompressing ?? (() => {
        }), onHeader, onChunk);
        return chunkSummary;
      }
      static WriteBlueprintFiles(blueprint, onMainFileHeader, onMainFileChunk, options) {
        const blueprintWriter = new blueprint_writer_1.BlueprintWriter();
        blueprintWriter.context.blueprintConfigVersion = blueprint.config.configVersion;
        blueprintWriter.context.saveVersion = hierarchical_version_context_1.HierarchyVersion.CreateOnHeader(blueprint.header.saveVersion);
        blueprintWriter.context.buildVersion = blueprint.header.buildVersion;
        blueprint_header_1.BlueprintHeader.Serialize(blueprintWriter, blueprint.header);
        const saveBodyPos = blueprintWriter.getBufferPosition();
        blueprint_writer_1.BlueprintWriter.SerializeObjects(blueprintWriter, blueprint.objects);
        blueprintWriter.endWriting();
        let binaryChunks = [];
        let binaryHeader;
        const mainFileChunkSummary = blueprintWriter.generateChunks(blueprint.compressionInfo, saveBodyPos, {
          onBinaryBeforeCompressing: options?.onMainFileBinaryBeforeCompressing ?? (() => {
          }),
          onHeader: onMainFileHeader,
          onChunk: onMainFileChunk
        });
        const configWriter = new blueprint_writer_1.BlueprintConfigWriter();
        configWriter.context.blueprintConfigVersion = blueprint.config.configVersion;
        configWriter.context.saveVersion = hierarchical_version_context_1.HierarchyVersion.CreateOnHeader(blueprint.header.saveVersion);
        configWriter.context.buildVersion = blueprint.header.buildVersion;
        blueprint_config_1.BlueprintConfig.Serialize(configWriter, blueprint.config);
        const configFileBinary = configWriter.endWriting();
        return {
          mainFileChunkSummary,
          configFileBinary
        };
      }
      static ParseBlueprintFiles(name2, blueprintFile, blueprintConfigFile, options) {
        const blueprintReader = new blueprint_reader_1.BlueprintReader(blueprintFile);
        blueprintReader.context.throwErrors = options?.throwErrors !== void 0 ? options.throwErrors : false;
        const header = blueprint_header_1.BlueprintHeader.Parse(blueprintReader);
        const inflateResult = blueprintReader.inflateChunks();
        if (options?.onDecompressedBlueprintBody !== void 0) {
          options.onDecompressedBlueprintBody(inflateResult.inflatedData);
        }
        const blueprintObjects = blueprint_reader_1.BlueprintReader.ParseObjects(blueprintReader);
        const blueprintConfigReader = new blueprint_reader_1.BlueprintConfigReader(blueprintConfigFile);
        blueprintConfigReader.context.saveVersion = hierarchical_version_context_1.HierarchyVersion.CreateOnHeader(header.saveVersion);
        const config = blueprint_config_1.BlueprintConfig.Parse(blueprintConfigReader);
        const blueprint = {
          name: name2,
          compressionInfo: blueprintReader.compressionInfo,
          header,
          config,
          objects: blueprintObjects
        };
        return blueprint;
      }
    };
    exports2.Parser = Parser;
    Parser.JSONStringifyModified = (obj, indent = 0) => JSON.stringify(obj, (key, value) => {
      if (typeof value === "bigint") {
        return value.toString();
      } else if (value === 0 && 1 / value < 0) {
        return "-0";
      }
      return value;
    }, indent);
  }
});

// node_modules/@etothepii/satisfactory-file-parser/build/parser/byte/binary-operable.interface.js
var require_binary_operable_interface = __commonJS({
  "node_modules/@etothepii/satisfactory-file-parser/build/parser/byte/binary-operable.interface.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
  }
});

// node_modules/@etothepii/satisfactory-file-parser/build/parser/byte/binary-readable.interface.js
var require_binary_readable_interface = __commonJS({
  "node_modules/@etothepii/satisfactory-file-parser/build/parser/byte/binary-readable.interface.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
  }
});

// node_modules/@etothepii/satisfactory-file-parser/build/parser/byte/binary-writable.interface.js
var require_binary_writable_interface = __commonJS({
  "node_modules/@etothepii/satisfactory-file-parser/build/parser/byte/binary-writable.interface.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
  }
});

// node_modules/@etothepii/satisfactory-file-parser/build/parser/context/reader-writer-context.js
var require_reader_writer_context = __commonJS({
  "node_modules/@etothepii/satisfactory-file-parser/build/parser/context/reader-writer-context.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
  }
});

// node_modules/@etothepii/satisfactory-file-parser/build/parser/satisfactory/blueprint/blueprint-header-version.js
var require_blueprint_header_version = __commonJS({
  "node_modules/@etothepii/satisfactory-file-parser/build/parser/satisfactory/blueprint/blueprint-header-version.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.BlueprintHeaderVersion = void 0;
    var BlueprintHeaderVersion;
    (function(BlueprintHeaderVersion2) {
      BlueprintHeaderVersion2[BlueprintHeaderVersion2["InitialVersion"] = 0] = "InitialVersion";
      BlueprintHeaderVersion2[BlueprintHeaderVersion2["AddedItemCosts"] = 1] = "AddedItemCosts";
      BlueprintHeaderVersion2[BlueprintHeaderVersion2["AddedUsedRecipes"] = 2] = "AddedUsedRecipes";
      BlueprintHeaderVersion2[BlueprintHeaderVersion2["VersionPlusOne"] = 3] = "VersionPlusOne";
      BlueprintHeaderVersion2[BlueprintHeaderVersion2["LatestVersion"] = 2] = "LatestVersion";
    })(BlueprintHeaderVersion || (exports2.BlueprintHeaderVersion = BlueprintHeaderVersion = {}));
  }
});

// node_modules/@etothepii/satisfactory-file-parser/build/parser/satisfactory/blueprint/blueprint.types.js
var require_blueprint_types = __commonJS({
  "node_modules/@etothepii/satisfactory-file-parser/build/parser/satisfactory/blueprint/blueprint.types.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
  }
});

// node_modules/@etothepii/satisfactory-file-parser/build/parser/satisfactory/edit/edit-constants.js
var require_edit_constants = __commonJS({
  "node_modules/@etothepii/satisfactory-file-parser/build/parser/satisfactory/edit/edit-constants.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.EDIT = void 0;
    var SWATCH_DESC_CONCRETE = "/Game/FactoryGame/Buildable/-Shared/Customization/Swatches/SwatchDesc_Concrete.SwatchDesc_Concrete_C";
    var SWATCH_SLOT_DEFAULT_FOUNDATIONS = "/Game/FactoryGame/Buildable/-Shared/Customization/Swatches/SwatchDesc_Slot16.SwatchDesc_Slot16_C";
    exports2.EDIT = {
      ENTITIES: {
        FOUNDATION: {
          FLAT: {
            NORMAL_8x1_01: {
              TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Foundation/Build_Foundation_8x1_01.Build_Foundation_8x1_01_C",
              CLASS_NAME: "Build_Foundation_8x1_01_C",
              RECIPE: "/Game/FactoryGame/Recipes/Buildings/Foundations/Recipe_Foundation_8x1_01.Recipe_Foundation_8x1_01_C",
              DEFAULT_SWATCH: SWATCH_SLOT_DEFAULT_FOUNDATIONS
            },
            NORMAL_8x2_01: {
              TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Foundation/Build_Foundation_8x1_01.Build_Foundation_8x2_01_C",
              CLASS_NAME: "Build_Foundation_8x2_01_C",
              RECIPE: "/Game/FactoryGame/Recipes/Buildings/Foundations/Recipe_Foundation_8x2_01.Recipe_Foundation_8x2_01_C",
              DEFAULT_SWATCH: SWATCH_SLOT_DEFAULT_FOUNDATIONS
            },
            NORMAL_8x4_01: {
              TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Foundation/Build_Foundation_8x1_01.Build_Foundation_8x4_01_C",
              CLASS_NAME: "Build_Foundation_8x4_01_C",
              RECIPE: "/Game/FactoryGame/Recipes/Buildings/Foundations/Recipe_Foundation_8x4_01.Recipe_Foundation_8x4_01_C",
              DEFAULT_SWATCH: SWATCH_SLOT_DEFAULT_FOUNDATIONS
            },
            CONCRETE_8x1: {
              TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Foundation/ConcreteSet/Build_Foundation_Concrete_8x1.Build_Foundation_Concrete_8x1_C",
              CLASS_NAME: "Build_Foundation_Concrete_8x1_C",
              RECIPE: "/Game/FactoryGame/Buildable/Building/Foundation/ConcreteSet/Recipe_Foundation_Concrete_8x1.Recipe_Foundation_Concrete_8x1_C",
              DEFAULT_SWATCH: SWATCH_DESC_CONCRETE
            },
            CONCRETE_8x2: {
              TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Foundation/ConcreteSet/Build_Foundation_Concrete_8x2.Build_Foundation_Concrete_8x2_C",
              CLASS_NAME: "Build_Foundation_Concrete_8x2_C",
              RECIPE: "/Game/FactoryGame/Buildable/Building/Foundation/ConcreteSet/Recipe_Foundation_Concrete_8x1.Recipe_Foundation_Concrete_8x1_C",
              DEFAULT_SWATCH: SWATCH_DESC_CONCRETE
            },
            CONCRETE_8x4: {
              TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Foundation/ConcreteSet/Build_Foundation_Concrete_8x4.Build_Foundation_Concrete_8x4_C",
              CLASS_NAME: "Foundation_Concrete_8x4_C",
              RECIPE: "/Game/FactoryGame/Buildable/Building/Foundation/ConcreteSet/Recipe_Foundation_Concrete_8x4.Recipe_Foundation_Concrete_8x4_C",
              DEFAULT_SWATCH: SWATCH_DESC_CONCRETE
            },
            METAL_8x1: {
              TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Foundation/GripMetal/Build_Foundation_Metal_8x4.Build_Foundation_Metal_8x1_C",
              CLASS_NAME: "Build_Foundation_Metal_8x1_C",
              RECIPE: "/Game/FactoryGame/Buildable/Building/Foundation/GripMetal/Recipe_Foundation_Metal_8x4.Recipe_Foundation_Metal_8x1_C",
              DEFAULT_SWATCH: SWATCH_SLOT_DEFAULT_FOUNDATIONS
            },
            METAL_8x2: {
              TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Foundation/GripMetal/Build_Foundation_Metal_8x4.Build_Foundation_Metal_8x2_C",
              CLASS_NAME: "Build_Foundation_Metal_8x2_C",
              RECIPE: "/Game/FactoryGame/Buildable/Building/Foundation/GripMetal/Recipe_Foundation_Metal_8x4.Recipe_Foundation_Metal_8x2_C",
              DEFAULT_SWATCH: SWATCH_SLOT_DEFAULT_FOUNDATIONS
            },
            METAL_8x4: {
              TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Foundation/GripMetal/Build_Foundation_Metal_8x4.Build_Foundation_Metal_8x4_C",
              CLASS_NAME: "Build_Foundation_Metal_8x4_C",
              RECIPE: "/Game/FactoryGame/Buildable/Building/Foundation/GripMetal/Recipe_Foundation_Metal_8x4.Recipe_Foundation_Metal_8x4_C",
              DEFAULT_SWATCH: SWATCH_SLOT_DEFAULT_FOUNDATIONS
            },
            CONCRETE_POLISHED_8x1: {
              TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Foundation/PolishedConcreteSet/Build_Foundation_ConcretePolished_8x4.Build_Foundation_ConcretePolished_8x1_C",
              CLASS_NAME: "Build_Foundation_ConcretePolished_8x1_C",
              RECIPE: "/Game/FactoryGame/Buildable/Building/Foundation/PolishedConcreteSet/Recipe_Foundation_ConcretePolished_8x4.Recipe_Foundation_ConcretePolished_8x1_C",
              DEFAULT_SWATCH: SWATCH_DESC_CONCRETE
            },
            CONCRETE_POLISHED_8x2: {
              TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Foundation/PolishedConcreteSet/Build_Foundation_ConcretePolished_8x4.Build_Foundation_ConcretePolished_8x2_C",
              CLASS_NAME: "Build_Foundation_ConcretePolished_8x2_C",
              RECIPE: "/Game/FactoryGame/Buildable/Building/Foundation/PolishedConcreteSet/Recipe_Foundation_ConcretePolished_8x4.Recipe_Foundation_ConcretePolished_8x2_C",
              DEFAULT_SWATCH: SWATCH_DESC_CONCRETE
            },
            CONCRETE_POLISHED_8x4: {
              TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Foundation/PolishedConcreteSet/Build_Foundation_ConcretePolished_8x4.Build_Foundation_ConcretePolished_8x4_C",
              CLASS_NAME: "Build_Foundation_ConcretePolished_8x4_C",
              RECIPE: "/Game/FactoryGame/Buildable/Building/Foundation/PolishedConcreteSet/Recipe_Foundation_ConcretePolished_8x4.Recipe_Foundation_ConcretePolished_8x4_C",
              DEFAULT_SWATCH: SWATCH_DESC_CONCRETE
            }
          },
          HALF: {
            NORMAL_8x1: {
              TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Foundation/FicsitSet/Build_QuarterPipeMiddle_Ficsit_8x1.Build_QuarterPipeMiddle_Ficsit_8x1_C",
              CLASS_NAME: "Build_QuarterPipeMiddle_Ficsit_8x1_C",
              RECIPE: "/Game/FactoryGame/Buildable/Building/Foundation/FicsitSet/Recipe_QuarterPipeMiddle_Ficsit_4x1.Recipe_QuarterPipeMiddle_Ficsit_4x1_C"
            },
            NORMAL_8x2: {
              TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Foundation/FicsitSet/Build_QuarterPipeMiddle_Ficsit_8x2.Build_QuarterPipeMiddle_Ficsit_8x2_C",
              CLASS_NAME: "Build_QuarterPipeMiddle_Ficsit_8x2_C"
            },
            NORMAL_8x4: {
              TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Foundation/FicsitSet/Build_QuarterPipeMiddle_Ficsit_8x4.Build_QuarterPipeMiddle_Ficsit_8x4_C",
              CLASS_NAME: "Build_QuarterPipeMiddle_Ficsit_8x4_C"
            },
            CONCRETE_8x1: {
              TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Foundation/ConcreteSet/Build_QuarterPipeMiddle_Concrete_8x1.Build_QuarterPipeMiddle_Concrete_8x1_C",
              CLASS_NAME: "Build_QuarterPipeMiddle_Concrete_8x1_C"
            },
            CONCRETE_8x2: {
              TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Foundation/ConcreteSet/Build_QuarterPipeMiddle_Concrete_8x2.Build_QuarterPipeMiddle_Concrete_8x2_C",
              CLASS_NAME: "Build_QuarterPipeMiddle_Concrete_8x2_C"
            },
            CONCRETE_8x4: {
              TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Foundation/ConcreteSet/Build_QuarterPipeMiddle_Concrete_8x4.Build_QuarterPipeMiddle_Concrete_8x4_C",
              CLASS_NAME: "Build_QuarterPipeMiddle_Concrete_8x4_C"
            },
            METAL_8x1: {
              TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Foundation/GripMetal/Build_QuarterPipeMiddle_Grip_8x1.Build_QuarterPipeMiddle_Grip_8x1_C",
              CLASS_NAME: "Build_QuarterPipeMiddle_Grip_8x1_C"
            },
            METAL_8x2: {
              TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Foundation/GripMetal/Build_QuarterPipeMiddle_Grip_8x2.Build_QuarterPipeMiddle_Grip_8x2_C",
              CLASS_NAME: "Build_QuarterPipeMiddle_Grip_8x2_C"
            },
            METAL_8x4: {
              TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Foundation/GripMetal/Build_QuarterPipeMiddle_Grip_8x4.Build_QuarterPipeMiddle_Grip_8x4_C",
              CLASS_NAME: "Build_QuarterPipeMiddle_Grip_8x4_C"
            },
            CONCRETE_POLISHED_8x1: {
              TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Foundation/PolishedConcreteSet/Build_QuarterPipeMiddle_PolishedConcrete_8x1.Build_QuarterPipeMiddle_PolishedConcrete_8x1_C",
              CLASS_NAME: "Build_QuarterPipeMiddle_PolishedConcrete_8x1_C"
            },
            CONCRETE_POLISHED_8x2: {
              TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Foundation/PolishedConcreteSet/Build_QuarterPipeMiddle_PolishedConcrete_8x2.Build_QuarterPipeMiddle_PolishedConcrete_8x2_C",
              CLASS_NAME: "Build_QuarterPipeMiddle_PolishedConcrete_8x2_C"
            },
            CONCRETE_POLISHED_8x4: {
              TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Foundation/PolishedConcreteSet/Build_QuarterPipeMiddle_PolishedConcrete_8x4.Build_QuarterPipeMiddle_PolishedConcrete_8x4_C",
              CLASS_NAME: "Build_QuarterPipeMiddle_PolishedConcrete_8x4_C"
            },
            ASPHALT_8x1: {
              TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Foundation/AsphaltSet/Build_QuarterPipeMiddle_Asphalt_8x1.Build_QuarterPipeMiddle_Asphalt_8x1_C",
              CLASS_NAME: "Build_QuarterPipeMiddle_Asphalt_8x1_C"
            },
            ASPHALT_8x2: {
              TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Foundation/AsphaltSet/Build_QuarterPipeMiddle_Asphalt_8x2.Build_QuarterPipeMiddle_Asphalt_8x2_C",
              CLASS_NAME: "Build_QuarterPipeMiddle_Asphalt_8x2_C"
            },
            ASPHALT_8x4: {
              TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Foundation/AsphaltSet/Build_QuarterPipeMiddle_Asphalt_8x4.Build_QuarterPipeMiddle_Asphalt_8x4_C",
              CLASS_NAME: "Build_QuarterPipeMiddle_Asphalt_8x4_C"
            }
          },
          RAMP: {
            SINGLE: {
              NORMAL_8x1_01: {
                TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Ramp/Build_Ramp_8x1_01.Build_Ramp_8x1_01_C",
                RECIPE: "/Game/FactoryGame/Recipes/Buildings/Ramps/Recipe_Ramp_8x1_01.Recipe_Ramp_8x1_01_C",
                DEFAULT_SWATCH: SWATCH_SLOT_DEFAULT_FOUNDATIONS
              },
              NORMAL_8x2_01: {
                TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Ramp/Build_Ramp_8x2_01.Build_Ramp_8x2_01_C",
                RECIPE: "/Game/FactoryGame/Recipes/Buildings/Ramps/Recipe_Ramp_8x2_01.Recipe_Ramp_8x2_01_C",
                DEFAULT_SWATCH: SWATCH_SLOT_DEFAULT_FOUNDATIONS
              },
              NORMAL_8x4_01: {
                TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Ramp/Build_Ramp_8x4_01.Build_Ramp_8x4_01_C",
                RECIPE: "/Game/FactoryGame/Recipes/Buildings/Ramps/Recipe_Ramp_8x4_01.Recipe_Ramp_8x4_01_C",
                DEFAULT_SWATCH: SWATCH_SLOT_DEFAULT_FOUNDATIONS
              },
              CONCRETE_8x1: {
                TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Foundation/ConcreteSet/Build_Ramp_Concrete_8x1.Build_Ramp_Concrete_8x1_C",
                CLASS_NAME: "Build_Ramp_Concrete_8x1_C"
              },
              CONCRETE_8x2: {
                TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Foundation/ConcreteSet/Build_Ramp_Concrete_8x2.Build_Ramp_Concrete_8x2_C",
                CLASS_NAME: "Build_Ramp_Concrete_8x2_C"
              },
              CONCRETE_8x4: {
                TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Foundation/ConcreteSet/Build_Ramp_Concrete_8x4.Build_Ramp_Concrete_8x4_C",
                CLASS_NAME: "Build_Ramp_Concrete_8x4_C"
              },
              METAL_8x1: {
                TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Foundation/GripMetal/Build_Ramp_Metal_8x1.Build_Ramp_Metal_8x1_C",
                CLASS_NAME: "Build_Ramp_Metal_8x1_C"
              },
              METAL_8x2: {
                TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Foundation/GripMetal/Build_Ramp_Metal_8x2.Build_Ramp_Metal_8x2_C",
                CLASS_NAME: "Build_Ramp_Metal_8x2_C"
              },
              METAL_8x4: {
                TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Foundation/GripMetal/Build_Ramp_Metal_8x4.Build_Ramp_Metal_8x4_C",
                CLASS_NAME: "Build_Ramp_Metal_8x4_C"
              },
              CONCRETE_POLISHED_8x1: {
                TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Foundation/PolishedConcreteSet/Build_Ramp_Polished_8x1.Build_Ramp_Polished_8x1_C",
                CLASS_NAME: "Build_Ramp_Polished_8x1_C"
              },
              CONCRETE_POLISHED_8x2: {
                TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Foundation/PolishedConcreteSet/Build_Ramp_Polished_8x2.Build_Ramp_Polished_8x2_C",
                CLASS_NAME: "Build_Ramp_Polished_8x2_C"
              },
              CONCRETE_POLISHED_8x4: {
                TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Foundation/PolishedConcreteSet/Build_Ramp_Polished_8x4.Build_Ramp_Polished_8x4_C",
                CLASS_NAME: "Build_Ramp_Polished_8x4_C"
              },
              ASPHALT_8x1: {
                TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Foundation/AsphaltSet/Build_Ramp_Asphalt_8x1.Build_Ramp_Asphalt_8x1_C",
                CLASS_NAME: "Build_Ramp_Asphalt_8x1_C"
              },
              ASPHALT_8x2: {
                TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Foundation/AsphaltSet/Build_Ramp_Asphalt_8x2.Build_Ramp_Asphalt_8x2_C",
                CLASS_NAME: "Build_Ramp_Asphalt_8x2_C"
              },
              ASPHALT_8x4: {
                TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Foundation/AsphaltSet/Build_Ramp_Asphalt_8x4.Build_Ramp_Asphalt_8x4_C",
                CLASS_NAME: "Build_Ramp_Asphalt_8x4_C"
              }
            },
            DOUBLE: {
              NORMAL_8x1: {
                TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Ramp/Build_RampDouble_8x1.Build_RampDouble_8x1_C",
                CLASS_NAME: "Build_RampDouble_8x1_C",
                RECIPE: "Game/FactoryGame/Recipes/Buildings/Ramps/Recipe_RampDouble_8x1.Recipe_RampDouble_8x1_C",
                DEFAULT_SWATCH: SWATCH_SLOT_DEFAULT_FOUNDATIONS
              },
              NORMAL_8x2: {
                TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Ramp/Build_RampDouble.Build_RampDouble_C",
                CLASS_NAME: "Build_RampDouble_C",
                DEFAULT_SWATCH: SWATCH_SLOT_DEFAULT_FOUNDATIONS
              },
              NORMAL_8x4: {
                TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Ramp/Build_Ramp_8x8x8.Build_Ramp_8x8x8_C",
                CLASS_NAME: "Build_Ramp_8x8x8_C",
                DEFAULT_SWATCH: SWATCH_SLOT_DEFAULT_FOUNDATIONS
              },
              METAL_8x1: {
                TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Foundation/GripMetal/Build_RampDouble_Metal_8x1.Build_RampDouble_Metal_8x1_C",
                CLASS_NAME: "Build_RampDouble_Metal_8x1_C",
                RECIPE: "/Game/FactoryGame/Buildable/Building/Foundation/GripMetal/Recipe_RampDouble_Metal_8x1.Recipe_RampDouble_Metal_8x1_C"
              },
              METAL_8x2: {
                TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Foundation/GripMetal/Build_RampDouble_Metal_8x2.Build_RampDouble_Metal_8x2_C",
                CLASS_NAME: "Build_RampDouble_Metal_8x2_C",
                RECIPE: "/Game/FactoryGame/Buildable/Building/Foundation/GripMetal/Recipe_RampDouble_Metal_8x2.Recipe_RampDouble_Metal_8x2_C"
              },
              METAL_8x4: {
                TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Foundation/GripMetal/Build_RampDouble_Metal_8x4.Build_RampDouble_Metal_8x4_C",
                CLASS_NAME: "Build_RampDouble_Metal_8x4_C",
                RECIPE: "/Game/FactoryGame/Buildable/Building/Foundation/GripMetal/Recipe_RampDouble_Metal_8x4.Recipe_RampDouble_Metal_8x4_C",
                DEFAULT_SWATCH: SWATCH_SLOT_DEFAULT_FOUNDATIONS
              },
              CONCRETE_8x1: {
                TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Foundation/ConcreteSet/Build_RampDouble_Concrete_8x1.Build_RampDouble_Concrete_8x1_C",
                CLASS_NAME: "Build_RampDouble_Concrete_8x1_C"
              },
              CONCRETE_8x2: {
                TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Foundation/ConcreteSet/Build_RampDouble_Concrete_8x2.Build_RampDouble_Concrete_8x2_C",
                CLASS_NAME: "Build_RampDouble_Concrete_8x1_C"
              },
              CONCRETE_8x4: {
                TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Foundation/ConcreteSet/Build_RampDouble_Concrete_8x4.Build_RampDouble_Concrete_8x4_C",
                CLASS_NAME: "Build_RampDouble_Concrete_8x1_C"
              },
              CONCRETE_POLISHED_8x1: {
                TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Foundation/PolishedConcreteSet/Build_RampDouble_Polished_8x1.Build_RampDouble_Polished_8x1_C",
                CLASS_NAME: "Build_RampDouble_Concrete_8x1_C"
              },
              CONCRETE_POLISHED_8x2: {
                TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Foundation/PolishedConcreteSet/Build_RampDouble_Polished_8x2.Build_RampDouble_Polished_8x2_C",
                CLASS_NAME: "Build_RampDouble_Concrete_8x1_C"
              },
              CONCRETE_POLISHED_8x4: {
                TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Foundation/PolishedConcreteSet/Build_RampDouble_Polished_8x4.Build_RampDouble_Polished_8x4_C",
                CLASS_NAME: "Build_RampDouble_Concrete_8x1_C"
              },
              ASPHALT_8x1: {
                TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Foundation/AsphaltSet/Build_RampDouble_Asphalt_8x1.Build_RampDouble_Asphalt_8x1_C",
                CLASS_NAME: "Build_RampDouble_Concrete_8x1_C"
              },
              ASPHALT_8x2: {
                TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Foundation/AsphaltSet/Build_RampDouble_Asphalt_8x2.Build_RampDouble_Asphalt_8x2_C",
                CLASS_NAME: "Build_RampDouble_Concrete_8x1_C"
              },
              ASPHALT_8x4: {
                TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Foundation/AsphaltSet/Build_RampDouble_Asphalt_8x4.Build_RampDouble_Asphalt_8x4_C",
                CLASS_NAME: "Build_RampDouble_Concrete_8x1_C"
              }
            },
            UPCORNER: {
              NORMAL_8x1: {
                TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Ramp/Build_Ramp_Diagonal_8x1_02.Build_Ramp_Diagonal_8x1_02_C",
                RECIPE: "/Game/FactoryGame/Recipes/Buildings/Ramps/Recipe_Ramp_Diagonal_8x1_02.Recipe_Ramp_Diagonal_8x1_02_C",
                DEFAULT_SWATCH: SWATCH_SLOT_DEFAULT_FOUNDATIONS
              },
              NORMAL_8x2: {
                TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Ramp/Build_Ramp_Diagonal_8x2_02.Build_Ramp_Diagonal_8x2_02_C",
                RECIPE: "/Game/FactoryGame/Recipes/Buildings/Ramps/Recipe_Ramp_Diagonal_8x2_02.Recipe_Ramp_Diagonal_8x2_02_C",
                DEFAULT_SWATCH: SWATCH_SLOT_DEFAULT_FOUNDATIONS
              },
              NORMAL_8x4: {
                TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Ramp/Build_Ramp_Diagonal_8x4_02.Build_Ramp_Diagonal_8x4_02_C",
                RECIPE: "/Game/FactoryGame/Recipes/Buildings/Ramps/Recipe_Ramp_Diagonal_8x4_02.Recipe_Ramp_Diagonal_8x4_02_C",
                DEFAULT_SWATCH: SWATCH_SLOT_DEFAULT_FOUNDATIONS
              },
              METAL_8x1: {
                TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Foundation/GripMetal/Build_Ramp_UpCorner_Metal_8x1.Build_Ramp_UpCorner_Metal_8x1_C",
                CLASS_NAME: "Build_Ramp_UpCorner_Metal_8x1_C"
              },
              METAL_8x2: {
                TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Foundation/GripMetal/Build_Ramp_UpCorner_Metal_8x2.Build_Ramp_UpCorner_Metal_8x2_C",
                CLASS_NAME: "Build_Ramp_UpCorner_Metal_8x2_C"
              },
              METAL_8x4: {
                TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Foundation/GripMetal/Build_Ramp_UpCorner_Metal_8x4.Build_Ramp_UpCorner_Metal_8x4_C",
                CLASS_NAME: "Build_Ramp_UpCorner_Metal_8x4_C"
              },
              CONCRETE_8x1: {
                TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Foundation/ConcreteSet/Build_Ramp_UpCorner_Concrete_8x1.Build_Ramp_UpCorner_Concrete_8x1_C",
                CLASS_NAME: "Build_Ramp_UpCorner_Concrete_8x1_C"
              },
              CONCRETE_8x2: {
                TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Foundation/ConcreteSet/Build_Ramp_UpCorner_Concrete_8x2.Build_Ramp_UpCorner_Concrete_8x2_C",
                CLASS_NAME: "Build_Ramp_UpCorner_Concrete_8x2_C"
              },
              CONCRETE_8x4: {
                TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Foundation/ConcreteSet/Build_Ramp_UpCorner_Concrete_8x4.Build_Ramp_UpCorner_Concrete_8x4_C",
                CLASS_NAME: "Build_Ramp_UpCorner_Concrete_8x4_C"
              },
              CONCRETE_POLISHED_8x1: {
                TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Foundation/PolishedConcreteSet/Build_Ramp_UpCorner_Polished_8x1.Build_Ramp_UpCorner_Polished_8x1_C",
                CLASS_NAME: "Build_Ramp_UpCorner_Polished_8x1_C"
              },
              CONCRETE_POLISHED_8x2: {
                TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Foundation/PolishedConcreteSet/Build_Ramp_UpCorner_Polished_8x2.Build_Ramp_UpCorner_Polished_8x2_C",
                CLASS_NAME: "Build_Ramp_UpCorner_Polished_8x2_C"
              },
              CONCRETE_POLISHED_8x4: {
                TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Foundation/PolishedConcreteSet/Build_Ramp_UpCorner_Polished_8x4.Build_Ramp_UpCorner_Polished_8x4_C",
                CLASS_NAME: "Build_Ramp_UpCorner_Polished_8x4_C"
              },
              ASPHALT_8x1: {
                TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Foundation/AsphaltSet/Build_Ramp_UpCorner_Asphalt_8x1.Build_Ramp_UpCorner_Asphalt_8x1_C",
                CLASS_NAME: "Build_Ramp_UpCorner_Asphalt_8x1_C"
              },
              ASPHALT_8x2: {
                TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Foundation/AsphaltSet/Build_Ramp_UpCorner_Asphalt_8x2.Build_Ramp_UpCorner_Asphalt_8x2_C",
                CLASS_NAME: "Build_Ramp_UpCorner_Asphalt_8x2_C"
              },
              ASPHALT_8x4: {
                TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Foundation/AsphaltSet/Build_Ramp_UpCorner_Asphalt_8x4.Build_Ramp_UpCorner_Asphalt_8x4_C",
                CLASS_NAME: "Build_Ramp_UpCorner_Asphalt_8x4_C"
              }
            },
            DOWNCORNER: {
              NORMAL_8x1_C: {
                TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Ramp/Build_Ramp_Diagonal_8x1_01.Build_Ramp_Diagonal_8x1_01_C",
                CLASS_NAME: "Build_Ramp_Diagonal_8x1_01_C"
              },
              NORMAL_8x2_C: {
                TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Ramp/Build_Ramp_Diagonal_8x2_01.Build_Ramp_Diagonal_8x2_01_C",
                CLASS_NAME: "Build_Ramp_Diagonal_8x2_01_C"
              },
              NORMAL_8x4_C: {
                TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Ramp/Build_Ramp_Diagonal_8x4_01.Build_Ramp_Diagonal_8x4_01_C",
                CLASS_NAME: "Build_Ramp_Diagonal_8x4_01_C"
              },
              METAL_8x1: {
                TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Foundation/GripMetal/Build_Ramp_DownCorner_Metal_8x1.Build_Ramp_DownCorner_Metal_8x1_C",
                CLASS_NAME: "Build_Ramp_DownCorner_Metal_8x1_C"
              },
              METAL_8x2: {
                TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Foundation/GripMetal/Build_Ramp_DownCorner_Metal_8x2.Build_Ramp_DownCorner_Metal_8x2_C",
                CLASS_NAME: "Build_Ramp_DownCorner_Metal_8x2_C"
              },
              METAL_8x4: {
                TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Foundation/GripMetal/Build_Ramp_DownCorner_Metal_8x4.Build_Ramp_DownCorner_Metal_8x4_C",
                CLASS_NAME: "Build_Ramp_DownCorner_Metal_8x4_C"
              },
              CONCRETE_8x1: {
                TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Foundation/ConcreteSet/Build_Ramp_DownCorner_Concrete_8x1.Build_Ramp_DownCorner_Concrete_8x1_C",
                CLASS_NAME: "Build_Ramp_DownCorner_Concrete_8x1_C"
              },
              CONCRETE_8x2: {
                TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Foundation/ConcreteSet/Build_Ramp_DownCorner_Concrete_8x2.Build_Ramp_DownCorner_Concrete_8x2_C",
                CLASS_NAME: "Build_Ramp_DownCorner_Concrete_8x2_C"
              },
              CONCRETE_8x4: {
                TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Foundation/ConcreteSet/Build_Ramp_DownCorner_Concrete_8x4.Build_Ramp_DownCorner_Concrete_8x4_C",
                CLASS_NAME: "Build_Ramp_DownCorner_Concrete_8x4_C"
              },
              CONCRETE_POLISHED_8x1: {
                TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Foundation/PolishedConcreteSet/Build_Ramp_DownCorner_Polished_8x1.Build_Ramp_DownCorner_Polished_8x1_C",
                CLASS_NAME: "Build_Ramp_DownCorner_Polished_8x1_C"
              },
              CONCRETE_POLISHED_8x2: {
                TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Foundation/PolishedConcreteSet/Build_Ramp_DownCorner_Polished_8x2.Build_Ramp_DownCorner_Polished_8x2_C",
                CLASS_NAME: "Build_Ramp_DownCorner_Polished_8x2_C"
              },
              CONCRETE_POLISHED_8x4: {
                TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Foundation/PolishedConcreteSet/Build_Ramp_DownCorner_Polished_8x4.Build_Ramp_DownCorner_Polished_8x4_C",
                CLASS_NAME: "Build_Ramp_DownCorner_Polished_8x4_C"
              },
              ASPHALT_8x1: {
                TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Foundation/AsphaltSet/Build_Ramp_DownCorner_Asphalt_8x1.Build_Ramp_DownCorner_Asphalt_8x1_C",
                CLASS_NAME: "Build_Ramp_DownCorner_Asphalt_8x1_C"
              },
              ASPHALT_8x2: {
                TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Foundation/AsphaltSet/Build_Ramp_DownCorner_Asphalt_8x2.Build_Ramp_DownCorner_Asphalt_8x2_C",
                CLASS_NAME: "Build_Ramp_DownCorner_Asphalt_8x2_C"
              },
              ASPHALT_8x4: {
                TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Foundation/AsphaltSet/Build_Ramp_DownCorner_Asphalt_8x4.Build_Ramp_DownCorner_Asphalt_8x4_C",
                CLASS_NAME: "Build_Ramp_DownCorner_Asphalt_8x4_C"
              }
            },
            INVERTED: {
              SINGLE: {
                NORMAL_8x1: {
                  TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Ramp/Build_RampInverted_8x1.Build_RampInverted_8x1_C",
                  CLASS_NAME: "Build_RampInverted_8x1_C"
                },
                NORMAL_8x2: {
                  TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Ramp/Build_RampInverted_8x2_01.Build_RampInverted_8x2_01_C",
                  CLASS_NAME: "Build_RampInverted_8x1_C"
                },
                NORMAL_8x4: {
                  TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Ramp/Build_Ramp_8x4_Inverted_01.Build_Ramp_8x4_Inverted_01_C",
                  CLASS_NAME: "Build_RampInverted_8x1_C"
                },
                METAL_8x1: {
                  TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Foundation/GripMetal/Build_InvertedRamp_Metal_8x1.Build_InvertedRamp_Metal_8x1_C",
                  CLASS_NAME: "Build_InvertedRamp_Metal_8x1_C"
                },
                METAL_8x2: {
                  TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Foundation/GripMetal/Build_InvertedRamp_Metal_8x2.Build_InvertedRamp_Metal_8x2_C",
                  CLASS_NAME: "Build_InvertedRamp_Metal_8x2_C"
                },
                METAL_8x4: {
                  TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Foundation/GripMetal/Build_InvertedRamp_Metal_8x4.Build_InvertedRamp_Metal_8x4_C",
                  CLASS_NAME: "Build_InvertedRamp_Metal_8x4_C"
                },
                CONCRETE_8x1: {
                  TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Foundation/ConcreteSet/Build_InvertedRamp_Concrete_8x1.Build_InvertedRamp_Concrete_8x1_C",
                  CLASS_NAME: "Build_InvertedRamp_Concrete_8x1_C"
                },
                CONCRETE_8x2: {
                  TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Foundation/ConcreteSet/Build_InvertedRamp_Concrete_8x2.Build_InvertedRamp_Concrete_8x2_C",
                  CLASS_NAME: "Build_InvertedRamp_Concrete_8x2_C"
                },
                CONCRETE_8x4: {
                  TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Foundation/ConcreteSet/Build_InvertedRamp_Concrete_8x4.Build_InvertedRamp_Concrete_8x4_C",
                  CLASS_NAME: "Build_InvertedRamp_Concrete_8x4_C"
                },
                CONCRETE_POLISHED_8x1: {
                  TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Foundation/PolishedConcreteSet/Build_InvertedRamp_Polished_8x1.Build_InvertedRamp_Polished_8x1_C",
                  CLASS_NAME: "Build_InvertedRamp_Polished_8x1_C"
                },
                CONCRETE_POLISHED_8x2: {
                  TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Foundation/PolishedConcreteSet/Build_InvertedRamp_Polished_8x2.Build_InvertedRamp_Polished_8x2_C",
                  CLASS_NAME: "Build_InvertedRamp_Polished_8x2_C"
                },
                CONCRETE_POLISHED_8x4: {
                  TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Foundation/PolishedConcreteSet/Build_InvertedRamp_Polished_8x4.Build_InvertedRamp_Polished_8x4_C",
                  CLASS_NAME: "Build_InvertedRamp_Polished_8x4_C"
                },
                ASPHALT_8x1: {
                  TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Foundation/AsphaltSet/Build_InvertedRamp_Asphalt_8x1.Build_InvertedRamp_Asphalt_8x1_C",
                  CLASS_NAME: "Build_InvertedRamp_Asphalt_8x1_C"
                },
                ASPHALT_8x2: {
                  TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Foundation/AsphaltSet/Build_InvertedRamp_Asphalt_8x2.Build_InvertedRamp_Asphalt_8x2_C",
                  CLASS_NAME: "Build_InvertedRamp_Asphalt_8x2_C"
                },
                ASPHALT_8x4: {
                  TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Foundation/AsphaltSet/Build_InvertedRamp_Asphalt_8x4.Build_InvertedRamp_Asphalt_8x4_C",
                  CLASS_NAME: "Build_InvertedRamp_Asphalt_8x4_C"
                }
              },
              UCORNER: {
                NORMAL_8x1: {
                  TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Ramp/Build_RampInverted_8x1_Corner_01.Build_RampInverted_8x1_Corner_01_C",
                  CLASS_NAME: "Build_RampInverted_8x1_Corner_01_C"
                },
                NORMAL_8x2: {
                  TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Ramp/Build_RampInverted_8x2_Corner_01.Build_RampInverted_8x2_Corner_01_C",
                  CLASS_NAME: "Build_RampInverted_8x2_Corner_01_C"
                },
                NORMAL_8x4: {
                  TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Ramp/Build_RampInverted_8x4_Corner_01.Build_RampInverted_8x4_Corner_01_C",
                  CLASS_NAME: "Build_RampInverted_8x4_Corner_01_C"
                },
                CONCRETE_8x1: {
                  TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Foundation/ConcreteSet/Build_InvertedRamp_UCorner_Concrete_8x1.Build_InvertedRamp_UCorner_Concrete_8x1_C",
                  CLASS_NAME: "Build_InvertedRamp_UCorner_Concrete_8x1_C"
                },
                CONCRETE_8x2: {
                  TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Foundation/ConcreteSet/Build_InvertedRamp_UCorner_Concrete_8x2.Build_InvertedRamp_UCorner_Concrete_8x2_C",
                  CLASS_NAME: "Build_InvertedRamp_UCorner_Concrete_8x2_C"
                },
                CONCRETE_8x4: {
                  TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Foundation/ConcreteSet/Build_InvertedRamp_UCorner_Concrete_8x4.Build_InvertedRamp_UCorner_Concrete_8x4_C",
                  CLASS_NAME: "Build_InvertedRamp_UCorner_Concrete_8x4_C"
                },
                METAL_8x1: {
                  TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Foundation/GripMetal/Build_InvertedRamp_UCorner_Metal_8x1.Build_InvertedRamp_UCorner_Metal_8x1_C",
                  CLASS_NAME: "Build_InvertedRamp_UCorner_Metal_8x1_C"
                },
                METAL_8x2: {
                  TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Foundation/GripMetal/Build_InvertedRamp_UCorner_Metal_8x2.Build_InvertedRamp_UCorner_Metal_8x2_C",
                  CLASS_NAME: "Build_InvertedRamp_UCorner_Metal_8x2_C"
                },
                METAL_8x4: {
                  TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Foundation/GripMetal/Build_InvertedRamp_UCorner_Metal_8x4.Build_InvertedRamp_UCorner_Metal_8x4_C",
                  CLASS_NAME: "Build_InvertedRamp_UCorner_Metal_8x4_C"
                },
                CONCRETE_POLISHED_8x1: {
                  TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Foundation/PolishedConcreteSet/Build_InvertedRamp_UCorner_Polished_8x1.Build_InvertedRamp_UCorner_Polished_8x1_C",
                  CLASS_NAME: "Build_InvertedRamp_UCorner_Polished_8x1_C"
                },
                CONCRETE_POLISHED_8x2: {
                  TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Foundation/PolishedConcreteSet/Build_InvertedRamp_UCorner_Polished_8x2.Build_InvertedRamp_UCorner_Polished_8x2_C",
                  CLASS_NAME: "Build_InvertedRamp_UCorner_Polished_8x2_C"
                },
                CONCRETE_POLISHED_8x4: {
                  TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Foundation/PolishedConcreteSet/Build_InvertedRamp_UCorner_Polished_8x4.Build_InvertedRamp_UCorner_Polished_8x4_C",
                  CLASS_NAME: "Build_InvertedRamp_UCorner_Polished_8x4_C"
                },
                ASPHALT_8x1: {
                  TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Foundation/AsphaltSet/Build_InvertedRamp_UCorner_Asphalt_8x1.Build_InvertedRamp_UCorner_Asphalt_8x1_C",
                  CLASS_NAME: "Build_InvertedRamp_UCorner_Asphalt_8x1_C"
                },
                ASPHALT_8x2: {
                  TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Foundation/AsphaltSet/Build_InvertedRamp_UCorner_Asphalt_8x2.Build_InvertedRamp_UCorner_Asphalt_8x2_C",
                  CLASS_NAME: "Build_InvertedRamp_UCorner_Asphalt_8x2_C"
                },
                ASPHALT_8x4: {
                  TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Foundation/AsphaltSet/Build_InvertedRamp_UCorner_Asphalt_8x4.Build_InvertedRamp_UCorner_Asphalt_8x4_C",
                  CLASS_NAME: "Build_InvertedRamp_UCorner_Asphalt_8x4_C"
                }
              },
              DCORNER: {
                NORMAL_8x1: {
                  TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Ramp/Build_RampInverted_8x1_Corner_02.Build_RampInverted_8x1_Corner_02_C",
                  CLASS_NAME: "Build_RampInverted_8x1_Corner_02_C"
                },
                NORMAL_8x2: {
                  TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Ramp/Build_RampInverted_8x2_Corner_02.Build_RampInverted_8x2_Corner_02_C",
                  CLASS_NAME: "Build_RampInverted_8x2_Corner_02_C"
                },
                NORMAL_8x4: {
                  TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Ramp/Build_RampInverted_8x4_Corner_02.Build_RampInverted_8x4_Corner_02_C",
                  CLASS_NAME: "Build_RampInverted_8x4_Corner_02_C"
                },
                CONCRETE_8x1: {
                  TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Foundation/ConcreteSet/Build_InvertedRamp_DCorner_Concrete_8x1.Build_InvertedRamp_DCorner_Concrete_8x1_C",
                  CLASS_NAME: "Build_InvertedRamp_DCorner_Concrete_8x1_C"
                },
                CONCRETE_8x2: {
                  TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Foundation/ConcreteSet/Build_InvertedRamp_DCorner_Concrete_8x2.Build_InvertedRamp_DCorner_Concrete_8x2_C",
                  CLASS_NAME: "Build_InvertedRamp_DCorner_Concrete_8x2_C"
                },
                CONCRETE_8x4: {
                  TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Foundation/ConcreteSet/Build_InvertedRamp_DCorner_Concrete_8x4.Build_InvertedRamp_DCorner_Concrete_8x4_C",
                  CLASS_NAME: "Build_InvertedRamp_DCorner_Concrete_8x4_C"
                },
                METAL_8x1: {
                  TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Foundation/GripMetal/Build_InvertedRamp_DCorner_Metal_8x1.Build_InvertedRamp_DCorner_Metal_8x1_C",
                  CLASS_NAME: "Build_InvertedRamp_DCorner_Metal_8x1_C"
                },
                METAL_8x2: {
                  TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Foundation/GripMetal/Build_InvertedRamp_DCorner_Metal_8x2.Build_InvertedRamp_DCorner_Metal_8x2_C",
                  CLASS_NAME: "Build_InvertedRamp_DCorner_Metal_8x2_C"
                },
                METAL_8x4: {
                  TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Foundation/GripMetal/Build_InvertedRamp_DCorner_Metal_8x4.Build_InvertedRamp_DCorner_Metal_8x4_C",
                  CLASS_NAME: "Build_InvertedRamp_DCorner_Metal_8x4_C"
                },
                CONCREtE_POLISHED_8x1: {
                  TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Foundation/PolishedConcreteSet/Build_InvertedRamp_DCorner_Polished_8x1.Build_InvertedRamp_DCorner_Polished_8x1_C",
                  CLASS_NAME: "Build_InvertedRamp_DCorner_Polished_8x1_C"
                },
                CONCREtE_POLISHED_8x2: {
                  TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Foundation/PolishedConcreteSet/Build_InvertedRamp_DCorner_Polished_8x2.Build_InvertedRamp_DCorner_Polished_8x2_C",
                  CLASS_NAME: "Build_InvertedRamp_DCorner_Polished_8x2_C"
                },
                CONCREtE_POLISHED_8x4: {
                  TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Foundation/PolishedConcreteSet/Build_InvertedRamp_DCorner_Polished_8x4.Build_InvertedRamp_DCorner_Polished_8x4_C",
                  CLASS_NAME: "Build_InvertedRamp_DCorner_Polished_8x4_C"
                },
                ASPHALT_8x1: {
                  TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Foundation/AsphaltSet/Build_InvertedRamp_DCorner_Asphalt_8x1.Build_InvertedRamp_DCorner_Asphalt_8x1_C",
                  CLASS_NAME: "Build_InvertedRamp_DCorner_Asphalt_8x1_C"
                },
                ASPHALT_8x2: {
                  TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Foundation/AsphaltSet/Build_InvertedRamp_DCorner_Asphalt_8x2.Build_InvertedRamp_DCorner_Asphalt_8x2_C",
                  CLASS_NAME: "Build_InvertedRamp_DCorner_Asphalt_8x2_C"
                },
                ASPHALT_8x4: {
                  TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Foundation/AsphaltSet/Build_InvertedRamp_DCorner_Asphalt_8x4.Build_InvertedRamp_DCorner_Asphalt_8x4_C",
                  CLASS_NAME: "Build_InvertedRamp_DCorner_Asphalt_8x4_C"
                }
              }
            }
          },
          PIPE: {
            HALF: {
              QUARTER: {
                NORMAL: {
                  TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Foundation/Build_QuarterPipe.Build_QuarterPipe_C",
                  CLASS_NAME: "Build_QuarterPipe_C"
                },
                CONCRETE: {
                  TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Foundation/ConcreteSet/Build_QuarterPipe_Concrete_8x4.Build_QuarterPipe_Concrete_8x4_C",
                  CLASS_NAME: "Build_QuarterPipe_Concrete_8x4_C"
                },
                METAL: {
                  TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Foundation/GripMetal/Build_QuarterPipe_Grip_8x4.Build_QuarterPipe_Grip_8x4_C",
                  CLASS_NAME: "Build_QuarterPipe_Grip_8x4_C"
                },
                CONCRETE_POLISHED: {
                  TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Foundation/PolishedConcreteSet/Build_QuarterPipe_ConcretePolished_8x4.Build_QuarterPipe_ConcretePolished_8x4_C",
                  CLASS_NAME: "Build_QuarterPipe_ConcretePolished_8x4_C"
                },
                ASPHALT: {
                  TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Foundation/AsphaltSet/Build_QuarterPipe_Asphalt_8x4.Build_QuarterPipe_Asphalt_8x4_C",
                  CLASS_NAME: "Build_QuarterPipe_Asphalt_8x4_C"
                }
              },
              QUARTER_INVERTED: {
                NORMAL: {
                  TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Foundation/Build_QuarterPipe_02.Build_QuarterPipe_02_C",
                  CLASS_NAME: "Build_QuarterPipe_02_C"
                },
                CONCRETE: {
                  TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Foundation/ConcreteSet/Build_DownQuarterPipe_Concrete_8x4.Build_DownQuarterPipe_Concrete_8x4_C",
                  CLASS_NAME: "Build_DownQuarterPipe_Concrete_8x4_C"
                },
                METAL: {
                  TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Foundation/GripMetal/Build_DownQuarterPipe_Grip_8x4.Build_DownQuarterPipe_Grip_8x4_C",
                  CLASS_NAME: "Build_DownQuarterPipe_Grip_8x4_C"
                },
                CONCRETE_POLISHED: {
                  TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Foundation/PolishedConcreteSet/Build_DownQuarterPipe_ConcretePolished_8x4.Build_DownQuarterPipe_ConcretePolished_8x4_C",
                  CLASS_NAME: "Build_DownQuarterPipe_ConcretePolished_8x4_C"
                },
                ASPHALT: {
                  TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Foundation/AsphaltSet/Build_DownQuarterPipe_Asphalt_8x4.Build_DownQuarterPipe_Asphalt_8x4_C",
                  CLASS_NAME: "Build_DownQuarterPipe_Asphalt_8x4_C"
                }
              },
              CORNER: {
                NORMAL: {
                  TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Foundation/Build_QuarterPipeCorner_01.Build_QuarterPipeCorner_01_C",
                  CLASS_NAME: "Build_QuarterPipeCorner_01_C"
                },
                CONCRETE: {
                  TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Foundation/ConcreteSet/Build_QuarterPipeInCorner_Concrete_8x4.Build_QuarterPipeInCorner_Concrete_8x4_C",
                  CLASS_NAME: "Build_QuarterPipeInCorner_Concrete_8x4_C"
                },
                METAL: {
                  TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Foundation/GripMetal/Build_QuarterPipeInCorner_Grip_8x4.Build_QuarterPipeInCorner_Grip_8x4_C",
                  CLASS_NAME: "Build_QuarterPipeInCorner_Grip_8x4_C"
                },
                CONCRETE_POLISHED: {
                  TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Foundation/PolishedConcreteSet/Build_QuarterPipeInCorner_ConcretePolished_8x4.Build_QuarterPipeInCorner_ConcretePolished_8x4_C",
                  CLASS_NAME: "Build_QuarterPipeInCorner_ConcretePolished_8x4_C"
                },
                ASPHALT: {
                  TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Foundation/AsphaltSet/Build_QuarterPipeInCorner_Asphalt_8x4.Build_QuarterPipeInCorner_Asphalt_8x4_C",
                  CLASS_NAME: "Build_QuarterPipeInCorner_Asphalt_8x4_C"
                }
              },
              CORNER_INVERTED: {
                NORMAL: {
                  TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Foundation/Build_QuarterPipeCorner_02.Build_QuarterPipeCorner_02_C",
                  CLASS_NAME: "Build_QuarterPipeCorner_02_C"
                },
                CONCRETE: {
                  TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Foundation/ConcreteSet/Build_DownQuarterPipeInCorner_Concrete_8x4.Build_DownQuarterPipeInCorner_Concrete_8x4_C",
                  CLASS_NAME: "Build_DownQuarterPipeInCorner_Concrete_8x4_C"
                },
                CONCRETE_POLISHED: {
                  TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Foundation/PolishedConcreteSet/Build_DownQuarterPipeInCorner_ConcretePolished_8x4.Build_DownQuarterPipeInCorner_ConcretePolished_8x4_C",
                  CLASS_NAME: "Build_DownQuarterPipeInCorner_ConcretePolished_8x4_C"
                },
                ASPHALT: {
                  TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Foundation/AsphaltSet/Build_DownQuarterPipeInCorner_Asphalt_8x4.Build_DownQuarterPipeInCorner_Asphalt_8x4_C",
                  CLASS_NAME: "Build_DownQuarterPipeInCorner_Asphalt_8x4_C"
                },
                METAL: {
                  TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Foundation/GripMetal/Build_DownQuarterPipeInCorner_Grip_8x4.Build_DownQuarterPipeInCorner_Grip_8x4_C",
                  CLASS_NAME: "Build_DownQuarterPipeInCorner_Grip_8x4_C"
                }
              }
            },
            FULL: {
              CORNER: {
                QUARTER_PIPE: {
                  TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Foundation/Build_QuarterPipeCorner_03.Build_QuarterPipeCorner_03_C",
                  CLASS_NAME: "Build_QuarterPipeCorner_03_C"
                },
                CONCRETE: {
                  TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Foundation/ConcreteSet/Build_QuarterPipeOutCorner_Concrete_8x4.Build_QuarterPipeOutCorner_Concrete_8x4_C",
                  CLASS_NAME: "Build_QuarterPipeOutCorner_Concrete_8x4_C"
                },
                METAL: {
                  TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Foundation/GripMetal/Build_QuarterPipeOutCorner_Grip_8x4.Build_QuarterPipeOutCorner_Grip_8x4_C",
                  CLASS_NAME: "Build_QuarterPipeOutCorner_Grip_8x4_C"
                },
                CONCRETE_POLISHED: {
                  TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Foundation/PolishedConcreteSet/Build_QuarterPipeOutCorner_ConcretePolished_8x4.Build_QuarterPipeOutCorner_ConcretePolished_8x4_C",
                  CLASs_NAME: "Build_QuarterPipeOutCorner_ConcretePolished_8x4_C"
                },
                ASPHALT: {
                  TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Foundation/AsphaltSet/Build_QuarterPipeOutCorner_Asphalt_8x4.Build_QuarterPipeOutCorner_Asphalt_8x4_C",
                  CLASS_NAME: "Build_QuarterPipeOutCorner_Asphalt_8x4_C"
                }
              },
              DOWN_QUARTER_PIPE: {
                NORMAL: {
                  TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Foundation/Build_QuarterPipeCorner_04.Build_QuarterPipeCorner_04_C",
                  CLASS_NAME: "Build_QuarterPipeCorner_04_C"
                },
                CONCRETE: {
                  TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Foundation/ConcreteSet/Build_DownQuarterPipeOutCorner_Concrete_8x4.Build_DownQuarterPipeOutCorner_Concrete_8x4_C",
                  CLASS_NAME: "Build_DownQuarterPipeOutCorner_Concrete_8x4_C"
                },
                CONCRETE_POLISHED: {
                  TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Foundation/PolishedConcreteSet/Build_DownQuarterPipeOutCorner_ConcretePolished_8x4.Build_DownQuarterPipeOutCorner_ConcretePolished_8x4_C",
                  CLASS_NAME: "Build_DownQuarterPipeOutCorner_ConcretePolished_8x4_C"
                },
                METAL: {
                  TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Foundation/GripMetal/Build_DownQuarterPipeOutCorner_Grip_8x4.Build_DownQuarterPipeOutCorner_Grip_8x4_C",
                  CLASS_NAME: "Build_DownQuarterPipeOutCorner_Grip_8x4_C"
                },
                ASPHALT: {
                  TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Foundation/AsphaltSet/Build_DownQuarterPipeOutCorner_Asphalt_8x4.Build_DownQuarterPipeOutCorner_Asphalt_8x4_C",
                  CLASS_NAME: "Build_DownQuarterPipeOutCorner_Asphalt_8x4_C"
                }
              },
              MIDDLE_IN: {
                NORMAL_8x1: {
                  TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Foundation/FicsitSet/Build_QuarterPipeMiddleInCorner_Ficsit_8x1.Build_QuarterPipeMiddleInCorner_Ficsit_8x1_C",
                  CLASS_NAME: "Build_QuarterPipeMiddleInCorner_Ficsit_8x1_C"
                },
                NORMAL_8x2: {
                  TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Foundation/FicsitSet/Build_QuarterPipeMiddleInCorner_Ficsit_8x2.Build_QuarterPipeMiddleInCorner_Ficsit_8x2_C",
                  CLASS_NAME: "Build_QuarterPipeMiddleInCorner_Ficsit_8x2_C"
                },
                NORMAL_8x4: {
                  TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Foundation/FicsitSet/Build_QuarterPipeMiddleInCorner_Ficsit_8x4.Build_QuarterPipeMiddleInCorner_Ficsit_8x4_C",
                  CLASS_NAME: "Build_QuarterPipeMiddleInCorner_Ficsit_8x4_C"
                },
                CONCRETE_8x1: {
                  TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Foundation/ConcreteSet/Build_QuarterPipeMiddleInCorner_Concrete_8x1.Build_QuarterPipeMiddleInCorner_Concrete_8x1_C",
                  CLASS_NAME: "Build_QuarterPipeMiddleInCorner_Concrete_8x1_C"
                },
                CONCRETE_8x2: {
                  TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Foundation/ConcreteSet/Build_QuarterPipeMiddleInCorner_Concrete_8x2.Build_QuarterPipeMiddleInCorner_Concrete_8x2_C",
                  CLASS_NAME: "Build_QuarterPipeMiddleInCorner_Concrete_8x2_C"
                },
                CONCRETE_8x4: {
                  TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Foundation/ConcreteSet/Build_QuarterPipeMiddleInCorner_Concrete_8x4.Build_QuarterPipeMiddleInCorner_Concrete_8x4_C",
                  CLASS_NAME: "Build_QuarterPipeMiddleInCorner_Concrete_8x4_C"
                },
                METAL_8x1: {
                  TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Foundation/GripMetal/Build_QuarterPipeMiddleInCorner_Grip_8x1.Build_QuarterPipeMiddleInCorner_Grip_8x1_C",
                  CLASS_NAME: "Build_QuarterPipeMiddleInCorner_Grip_8x1_C"
                },
                METAL_8x2: {
                  TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Foundation/GripMetal/Build_QuarterPipeMiddleInCorner_Grip_8x2.Build_QuarterPipeMiddleInCorner_Grip_8x2_C",
                  CLASS_NAME: "Build_QuarterPipeMiddleInCorner_Grip_8x2_C"
                },
                METAL_8x4: {
                  TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Foundation/GripMetal/Build_QuarterPipeMiddleInCorner_Grip_8x4.Build_QuarterPipeMiddleInCorner_Grip_8x4_C",
                  CLASS_NAME: "Build_QuarterPipeMiddleInCorner_Grip_8x4_C"
                },
                CONCRETE_POLISHED_8x1: {
                  TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Foundation/PolishedConcreteSet/Build_QuarterPipeMiddleInCorner_PolishedConcrete_8x1.Build_QuarterPipeMiddleInCorner_PolishedConcrete_8x1_C",
                  CLASS_NAME: "Build_QuarterPipeMiddleInCorner_PolishedConcrete_8x1_C"
                },
                CONCRETE_POLISHED_8x2: {
                  TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Foundation/PolishedConcreteSet/Build_QuarterPipeMiddleInCorner_PolishedConcrete_8x2.Build_QuarterPipeMiddleInCorner_PolishedConcrete_8x2_C",
                  CLASS_NAME: "Build_QuarterPipeMiddleInCorner_PolishedConcrete_8x2_C"
                },
                CONCRETE_POLISHED_8x4: {
                  TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Foundation/PolishedConcreteSet/Build_QuarterPipeMiddleInCorner_PolishedConcrete_8x4.Build_QuarterPipeMiddleInCorner_PolishedConcrete_8x4_C",
                  CLASS_NAME: "Build_QuarterPipeMiddleInCorner_PolishedConcrete_8x4_C"
                },
                ASPHALT_8x1: {
                  TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Foundation/AsphaltSet/Build_QuarterPipeMiddleInCorner_Asphalt_8x1.Build_QuarterPipeMiddleInCorner_Asphalt_8x1_C",
                  CLASS_NAME: "Build_QuarterPipeMiddleInCorner_Asphalt_8x1_C"
                },
                ASPHALT_8x2: {
                  TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Foundation/AsphaltSet/Build_QuarterPipeMiddleInCorner_Asphalt_8x2.Build_QuarterPipeMiddleInCorner_Asphalt_8x2_C",
                  CLASS_NAME: "Build_QuarterPipeMiddleInCorner_Asphalt_8x2_C"
                },
                ASPHALT_8x4: {
                  TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Foundation/AsphaltSet/Build_QuarterPipeMiddleInCorner_Asphalt_8x4.Build_QuarterPipeMiddleInCorner_Asphalt_8x4_C",
                  CLASS_NAME: "Build_QuarterPipeMiddleInCorner_Asphalt_8x4_C"
                }
              },
              QUARTER_MIDDLE_OUT: {
                NORMAL_4x1: {
                  TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Foundation/FicsitSet/Build_QuarterPipeMiddleOutCorner_Ficsit_4x1.Build_QuarterPipeMiddleOutCorner_Ficsit_4x1_C",
                  CLASS_NAME: "Build_QuarterPipeMiddleOutCorner_Ficsit_4x1_C"
                },
                NORMAL_4x2: {
                  TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Foundation/FicsitSet/Build_QuarterPipeMiddleOutCorner_Ficsit_4x2.Build_QuarterPipeMiddleOutCorner_Ficsit_4x2_C",
                  CLASS_NAME: "Build_QuarterPipeMiddleOutCorner_Ficsit_4x2_C"
                },
                NORMAL_4x4: {
                  TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Foundation/FicsitSet/Build_QuarterPipeMiddleOutCorner_Ficsit_4x4.Build_QuarterPipeMiddleOutCorner_Ficsit_4x4_C",
                  CLASS_NAME: "Build_QuarterPipeMiddleOutCorner_Ficsit_4x4_C"
                },
                CONCRETE_4x1: {
                  TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Foundation/ConcreteSet/Build_QuarterPipeMiddleOutCorner_Concrete_4x1.Build_QuarterPipeMiddleOutCorner_Concrete_4x1_C",
                  CLASS_NAME: "Build_QuarterPipeMiddleOutCorner_Concrete_4x1_C"
                },
                CONCRETE_4x2: {
                  TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Foundation/ConcreteSet/Build_QuarterPipeMiddleOutCorner_Concrete_4x2.Build_QuarterPipeMiddleOutCorner_Concrete_4x2_C",
                  CLASS_NAME: "Build_QuarterPipeMiddleOutCorner_Concrete_4x2_C"
                },
                CONCRETE_4x4: {
                  TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Foundation/ConcreteSet/Build_QuarterPipeMiddleOutCorner_Concrete_4x4.Build_QuarterPipeMiddleOutCorner_Concrete_4x4_C",
                  CLASS_NAME: "Build_QuarterPipeMiddleOutCorner_Concrete_4x4_C"
                },
                METAL_4x1: {
                  TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Foundation/GripMetal/Build_QuarterPipeMiddleOutCorner_Grip_4x1.Build_QuarterPipeMiddleOutCorner_Grip_4x1_C",
                  CLASS_NAME: "Build_QuarterPipeMiddleOutCorner_Grip_4x1_C"
                },
                METAL_4x2: {
                  TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Foundation/GripMetal/Build_QuarterPipeMiddleOutCorner_Grip_4x2.Build_QuarterPipeMiddleOutCorner_Grip_4x2_C",
                  CLASS_NAME: "Build_QuarterPipeMiddleOutCorner_Grip_4x2_C"
                },
                METAL_4x4: {
                  TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Foundation/GripMetal/Build_QuarterPipeMiddleOutCorner_Grip_4x4.Build_QuarterPipeMiddleOutCorner_Grip_4x4_C",
                  CLASS_NAME: "Build_QuarterPipeMiddleOutCorner_Grip_4x4_C"
                },
                CONCRETE_POLISHED_4x1: {
                  TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Foundation/PolishedConcreteSet/Build_QuarterPipeMiddleOutCorner_PolishedConcrete_4x1.Build_QuarterPipeMiddleOutCorner_PolishedConcrete_4x1_C",
                  CLASS_NAME: "Build_QuarterPipeMiddleOutCorner_PolishedConcrete_4x1_C"
                },
                CONCRETE_POLISHED_4x2: {
                  TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Foundation/PolishedConcreteSet/Build_QuarterPipeMiddleOutCorner_PolishedConcrete_4x2.Build_QuarterPipeMiddleOutCorner_PolishedConcrete_4x2_C",
                  CLASS_NAME: "Build_QuarterPipeMiddleOutCorner_PolishedConcrete_4x2_C"
                },
                CONCRETE_POLISHED_4x4: {
                  TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Foundation/PolishedConcreteSet/Build_QuarterPipeMiddleOutCorner_PolishedConcrete_4x4.Build_QuarterPipeMiddleOutCorner_PolishedConcrete_4x4_C",
                  CLASS_NAME: "Build_QuarterPipeMiddleOutCorner_PolishedConcrete_4x4_C"
                },
                ASPHALT_4x1: {
                  TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Foundation/AsphaltSet/Build_QuarterPipeMiddleOutCorner_Asphalt_4x1.Build_QuarterPipeMiddleOutCorner_Asphalt_4x1_C",
                  CLASS_NAME: "Build_QuarterPipeMiddleOutCorner_Asphalt_4x1_C"
                },
                ASPHALT_4x2: {
                  TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Foundation/AsphaltSet/Build_QuarterPipeMiddleOutCorner_Asphalt_4x2.Build_QuarterPipeMiddleOutCorner_Asphalt_4x2_C",
                  CLASS_NAME: "Build_QuarterPipeMiddleOutCorner_Asphalt_4x2_C"
                },
                ASPHALT_4x4: {
                  TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Foundation/AsphaltSet/Build_QuarterPipeMiddleOutCorner_Asphalt_4x4.Build_QuarterPipeMiddleOutCorner_Asphalt_4x4_C",
                  CLASS_NAME: "Build_QuarterPipeMiddleOutCorner_Asphalt_4x4_C"
                }
              }
            }
          },
          FRAME: {
            FLAT: {
              TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Foundation/Build_Foundation_Frame_01.Build_Foundation_Frame_01_C",
              CLASS_NAME: "Build_Foundation_Frame_01_C"
            },
            FLAT_THIN: {
              TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Foundation/Build_Flat_Frame_01.Build_Flat_Frame_01_C",
              CLASS_NAME: "Build_Flat_Frame_01_C"
            },
            RAMP: {
              TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Ramp/Build_Ramp_Frame_01.Build_Ramp_Frame_01_C",
              CLASS_NAME: "Build_Ramp_Frame_01_C"
            },
            INVERTED_RAMP: {
              TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Ramp/Build_Ramp_Frame_Inverted_01.Build_Ramp_Frame_Inverted_01_C",
              CLASS_NAME: "Build_Ramp_Frame_Inverted_01_C"
            }
          },
          STAIRS: {
            NORMAL_8x1: {
              TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Foundation/FicsitSet/Build_Stair_FicsitSet_8x1_01.Build_Stair_FicsitSet_8x1_01_C",
              CLASS_NAME: "Build_Stair_FicsitSet_8x1_01_C"
            },
            NORMAL_8x2: {
              TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Foundation/FicsitSet/Build_Stair_FicsitSet_8x2_01.Build_Stair_FicsitSet_8x2_01_C",
              CLASS_NAME: "Build_Stair_FicsitSet_8x2_01_C"
            },
            NORMAL_8x4: {
              TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Foundation/FicsitSet/Build_Stair_FicsitSet_8x4_01.Build_Stair_FicsitSet_8x4_01_C",
              CLASS_NAME: "Build_Stair_FicsitSet_8x4_01_C"
            },
            CONCRETE_8x1: {
              TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Foundation/ConcreteSet/Build_Stair_Concrete_8x1.Build_Stair_Concrete_8x1_C",
              CLASS_NAME: "Build_Stair_Concrete_8x1_C"
            },
            CONCRETE_8x2: {
              TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Foundation/ConcreteSet/Build_Stair_Concrete_8x2.Build_Stair_Concrete_8x2_C",
              CLASS_NAME: "Build_Stair_Concrete_8x2_C"
            },
            CONCRETE_8x4: {
              TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Foundation/ConcreteSet/Build_Stair_Concrete_8x4.Build_Stair_Concrete_8x4_C",
              CLASS_NAME: "Build_Stair_Concrete_8x4_C"
            },
            CONCRETE_POLISHED_8x1: {
              TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Foundation/PolishedConcreteSet/Build_Stair_PolishedConcrete_8x1.Build_Stair_PolishedConcrete_8x1_C",
              CLASS_NAME: "Build_Stair_PolishedConcrete_8x1_C"
            },
            CONCRETE_POLISHED_8x2: {
              TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Foundation/PolishedConcreteSet/Build_Stair_PolishedConcrete_8x2.Build_Stair_PolishedConcrete_8x2_C",
              CLASS_NAME: "Build_Stair_PolishedConcrete_8x2_C"
            },
            CONCRETE_POLISHED_8x4: {
              TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Foundation/PolishedConcreteSet/Build_Stair_PolishedConcrete_8x4.Build_Stair_PolishedConcrete_8x4_C",
              CLASS_NAME: "Build_Stair_PolishedConcrete_8x4_C"
            },
            ASPHALT_8x1: {
              TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Foundation/AsphaltSet/Build_Stair_Asphalt_8x1.Build_Stair_Asphalt_8x1_C",
              CLASS_NAME: "Build_Stair_Asphalt_8x1_C"
            },
            ASPHALT_8x2: {
              TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Foundation/AsphaltSet/Build_Stair_Asphalt_8x2.Build_Stair_Asphalt_8x2_C",
              CLASS_NAME: "Build_Stair_Asphalt_8x2_C"
            },
            ASPHALT_8x4: {
              TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Foundation/AsphaltSet/Build_Stair_Asphalt_8x4.Build_Stair_Asphalt_8x4_C",
              CLASS_NAME: "Build_Stair_Asphalt_8x4_C"
            },
            METAL_8x1: {
              TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Foundation/GripMetal/Build_Stair_GripMetal_8x1.Build_Stair_GripMetal_8x1_C",
              CLASS_NAME: "Build_Stair_GripMetal_8x1_C"
            },
            METAL_8x2: {
              TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Foundation/GripMetal/Build_Stair_GripMetal_8x2.Build_Stair_GripMetal_8x2_C",
              CLASS_NAME: "Build_Stair_GripMetal_8x2_C"
            },
            METAL_8x4: {
              TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Foundation/GripMetal/Build_Stair_GripMetal_8x4.Build_Stair_GripMetal_8x4_C",
              CLASS_NAME: "Build_Stair_GripMetal_8x4_C"
            }
          }
        },
        WALL: {
          SOLID: {
            NORMAL_8x1: {
              TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Wall/FicsitWallSet/Build_Wall_Orange_8x1.Build_Wall_Orange_8x1_C",
              CLASS_NAME: "Build_Wall_Orange_8x1_C"
            },
            NORMAL_8x4: {
              TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Wall/Build_Wall_8x4_01.Build_Wall_8x4_01_C",
              RECIPE: "/Game/FactoryGame/Recipes/Buildings/Walls/Recipe_Wall_8x4_01.Recipe_Wall_8x4_01_C",
              CLASS_NAME: "Build_Wall_8x4_01_C"
            },
            CONCRETE_8x1: {
              TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Wall/ConcreteWallSet/Build_Wall_Concrete_8x1.Build_Wall_Concrete_8x1_C",
              CLASS_NAME: "Build_Wall_Concrete_8x1_C"
            },
            CONCRETE_8x4: {
              TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Wall/ConcreteWallSet/Build_Wall_Concrete_8x4.Build_Wall_Concrete_8x4_C",
              CLASS_NAME: "Build_Wall_Concrete_8x4_C"
            },
            STEEL_8x1: {
              TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Wall/SteelWallSet/Build_SteelWall_8x1.Build_SteelWall_8x1_C",
              CLASS_NAME: "Build_SteelWall_8x1_C"
            },
            STEEL_8x4: {
              TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Wall/Build_Wall_8x4_02.Build_Wall_8x4_02_C",
              CLASS_NAME: "Build_Wall_8x4_02_C"
            }
          },
          CORNER: {
            NORMAL_8x4: {
              TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Wall/FicsitWallSet/Build_Wall_Orange_8x4_Corner_01.Build_Wall_Orange_8x4_Corner_01_C",
              CLASS_NAME: "Build_Wall_Orange_8x4_Corner_01_C"
            },
            NORMAL_8x8: {
              TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Wall/FicsitWallSet/Build_Wall_Orange_8x8_Corner_01.Build_Wall_Orange_8x8_Corner_01_C",
              CLASS_NAME: "Build_Wall_Orange_8x8_Corner_01_C"
            },
            NORMAL_8x4_2: {
              TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Wall/FicsitWallSet/Build_Wall_Orange_8x4_Corner_02.Build_Wall_Orange_8x4_Corner_02_C",
              CLASS_NAME: "Build_Wall_Orange_8x4_Corner_02_C"
            },
            NORMAL_8x8_2: {
              TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Wall/FicsitWallSet/Build_Wall_Orange_8x8_Corner_02.Build_Wall_Orange_8x8_Corner_02_C",
              CLASS_NAME: "Build_Wall_Orange_8x8_Corner_02_C"
            },
            CONCRETE_8x4: {
              TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Wall/ConcreteWallSet/Build_Wall_Concrete_8x4_Corner_01.Build_Wall_Concrete_8x4_Corner_01_C",
              CLASS_NAME: "Build_Wall_Concrete_8x4_Corner_01_C"
            },
            CONCRETE_8x4_2: {
              TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Wall/ConcreteWallSet/Build_Wall_Concrete_8x4_Corner_2.Build_Wall_Concrete_8x4_Corner_2_C",
              CLASS_NAME: "Build_Wall_Concrete_8x4_Corner_2_C"
            },
            CONCRETE_8x8: {
              TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Wall/ConcreteWallSet/Build_Wall_Concrete_8x8_Corner_01.Build_Wall_Concrete_8x8_Corner_01_C",
              CLASS_NAME: "Build_Wall_Concrete_8x8_Corner_01_C"
            },
            CONCRETE_8x8_2: {
              TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Wall/ConcreteWallSet/Build_Wall_Concrete_8x8_Corner_2.Build_Wall_Concrete_8x8_Corner_2_C",
              CLASS_NAME: "Build_Wall_Concrete_8x8_Corner_2_C"
            },
            STEEL_8x4: {
              TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Wall/SteelWallSet/Build_Wall_Steel_8x4_Corner_01.Build_Wall_Steel_8x4_Corner_01_C",
              CLASS_NAME: "Build_Wall_Steel_8x4_Corner_01_C"
            },
            STEEL_8x4_2: {
              TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Wall/SteelWallSet/Build_Wall_Steel_8x4_Corner_2.Build_Wall_Steel_8x4_Corner_2_C",
              CLASS_NAME: "Build_Wall_Steel_8x4_Corner_2_C"
            },
            STEEL_8x8: {
              TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Wall/SteelWallSet/Build_Wall_Steel_8x8_Corner_01.Build_Wall_Steel_8x8_Corner_01_C",
              CLASS_NAME: "Build_Wall_Steel_8x8_Corner_01_C"
            },
            STEEL_8x8_2: {
              TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Wall/SteelWallSet/Build_Wall_Steel_8x8_Corner_2.Build_Wall_Steel_8x8_Corner_2_C",
              CLASS_NAME: "Build_Wall_Steel_8x8_Corner_2_C"
            }
          },
          GATE: {
            NORMAL_WALL_GATE: {
              RECIPE: "/Game/FactoryGame/Recipes/Buildings/Walls/Recipe_Wall_Gate_8x4_01.Recipe_Wall_Gate_8x4_01_C",
              TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Wall/Build_Wall_Gate_8x4_01.Build_Wall_Gate_8x4_01_C",
              CLASS_NAME: "Build_Wall_Gate_8x4_01_C"
            },
            AUTOMATED: {
              TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Doors/Build_Gate_Automated_8x4.Build_Gate_Automated_8x4_C",
              CLASS_NAME: "Build_Gate_Automated_8x4_C"
            },
            CONCRETE_WALL_GATE: {
              TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Wall/ConcreteWallSet/Build_Wall_Concrete_Gate_8x4.Build_Wall_Concrete_Gate_8x4_C",
              CLASS_NAME: "Build_Wall_Concrete_Gate_8x4_C"
            },
            STEEL_WALL_GATE: {
              TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Wall/SteelWallSet/Build_SteelWall_8x4_Gate_01.Build_SteelWall_8x4_Gate_01_C",
              CLASS_NAME: "Build_SteelWall_8x4_Gate_01_C"
            },
            BIG_GARAGE: {
              TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Doors/Build_BigGarageDoor_16x8.Build_BigGarageDoor_16x8_C",
              CLASS_NAME: "Build_BigGarageDoor_16x8_C"
            }
          },
          CONVEYOR: {
            ONE_HOLE: {
              NORMAL: {
                TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Wall/Build_Wall_Conveyor_8x4_03.Build_Wall_Conveyor_8x4_03_C",
                CLASS_NAME: "Build_Wall_Conveyor_8x4_03_C"
              },
              CONCRETE: {
                TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Wall/ConcreteWallSet/Build_Wall_Concrete_8x4_ConveyorHole_01.Build_Wall_Concrete_8x4_ConveyorHole_01_C",
                CLASS_NAME: "Build_Wall_Concrete_8x4_ConveyorHole_01_C"
              },
              STEEL: {
                TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Wall/Build_Wall_Conveyor_8x4_03_Steel.Build_Wall_Conveyor_8x4_03_Steel_C",
                CLASS_NAME: "Build_Wall_Conveyor_8x4_03_Steel_C"
              }
            },
            TWO_HOLES: {
              NORMAL: {
                TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Wall/Build_Wall_Conveyor_8x4_02.Build_Wall_Conveyor_8x4_02_C",
                CLASS_NAME: "Build_Wall_Conveyor_8x4_02_C"
              },
              CONCRETE: {
                TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Wall/ConcreteWallSet/Build_Wall_Concrete_8x4_ConveyorHole_02.Build_Wall_Concrete_8x4_ConveyorHole_02_C",
                CLASS_NAME: "Build_Wall_Concrete_8x4_ConveyorHole_02_C"
              },
              STEEL: {
                TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Wall/Build_Wall_Conveyor_8x4_02_Steel.Build_Wall_Conveyor_8x4_02_Steel_C",
                CLASS_NAME: "Build_Wall_Conveyor_8x4_02_Steel_C"
              }
            },
            THREE_HOLES: {
              NORMAL: {
                TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Wall/Build_Wall_Conveyor_8x4_01.Build_Wall_Conveyor_8x4_01_C",
                CLASS_NAME: "Build_Wall_Conveyor_8x4_01_C"
              },
              CONCRETE: {
                TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Wall/ConcreteWallSet/Build_Wall_Concrete_8x4_ConveyorHole_03.Build_Wall_Concrete_8x4_ConveyorHole_03_C",
                CLASS_NAME: "Build_Wall_Concrete_8x4_ConveyorHole_03_C"
              },
              STEEL: {
                TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Wall/Build_Wall_Conveyor_8x4_01_Steel.Build_Wall_Conveyor_8x4_01_Steel_C",
                CLASS_NAME: "Build_Wall_Conveyor_8x4_01_Steel_C"
              }
            }
          },
          DOOR: {
            NORMAL_CENTER: {
              RECIPE: "/Game/FactoryGame/Recipes/Buildings/Walls/Recipe_Wall_Door_8x4_01.Recipe_Wall_Door_8x4_01_C",
              TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Wall/Build_Wall_Door_8x4_01.Build_Wall_Door_8x4_01_C",
              CLASS_NAME: "Build_Wall_Door_8x4_01_C"
            },
            NORMAL_SIDE: {
              TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Wall/Build_Wall_Door_8x4_03.Build_Wall_Door_8x4_03_C",
              CLASS_NAME: "Build_Wall_Door_8x4_03_C"
            },
            CONCRETE_CENTER: {
              TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Wall/ConcreteWallSet/Build_Wall_Concrete_CDoor_8x4.Build_Wall_Concrete_CDoor_8x4_C",
              CLASS_NAME: "Build_Wall_Concrete_CDoor_8x4_C"
            },
            CONCRETE_SIDE: {
              TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Wall/ConcreteWallSet/Build_Wall_Concrete_SDoor_8x4.Build_Wall_Concrete_SDoor_8x4_C",
              CLASS_NAME: "Build_Wall_Concrete_SDoor_8x4_C"
            },
            STEEL_SIDE: {
              TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Wall/Build_Wall_Door_8x4_03_Steel.Build_Wall_Door_8x4_03_Steel_C",
              CLASS_NAME: "Build_Wall_Door_8x4_03_Steel_C"
            },
            STEEL_CENTER: {
              TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Wall/Build_Wall_Door_8x4_01_Steel.Build_Wall_Door_8x4_01_Steel_C",
              CLASS_NAME: "Build_Wall_Door_8x4_01_Steel_C"
            }
          },
          WINDOW: {
            THIN_01: {
              TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Wall/Build_Wall_Window_Thin_8x4_01.Build_Wall_Window_Thin_8x4_01_C",
              CLASS_NAME: "Build_Wall_Window_Thin_8x4_01_C"
            },
            THIN_02: {
              TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Wall/Build_Wall_Window_Thin_8x4_01.Build_Wall_Window_Thin_8x4_02_C",
              CLASS_NAME: "Build_Wall_Window_Thin_8x4_02_C"
            },
            NORMAL_8x4_01: {
              RECIPE: "/Game/FactoryGame/Recipes/Buildings/Walls/Recipe_Wall_Window_8x4_01.Recipe_Wall_Window_8x4_01_C",
              TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Wall/Build_Wall_Window_8x4_01.Build_Wall_Window_8x4_01_C",
              CLASS_NAME: "Build_Wall_Window_8x4_01_C"
            },
            NORMAL_8x4_02: {
              TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Wall/Build_Wall_Window_8x4_02.Build_Wall_Window_8x4_02_C",
              CLASS_NAME: "Build_Wall_Window_8x4_02_C"
            },
            NORMAL_8x4_03: {
              TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Wall/Build_Wall_Window_8x4_03.Build_Wall_Window_8x4_03_C",
              CLASS_NAME: "Build_Wall_Window_8x4_03_C"
            },
            NORMAL_8x4_04: {
              TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Wall/Build_Wall_Window_8x4_04.Build_Wall_Window_8x4_04_C",
              CLASS_NAME: "Build_Wall_Window_8x4_04_C"
            },
            NORMAL_8x4_05: {
              TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Wall/Build_Wall_Window_8x4_05.Build_Wall_Window_8x4_05_C",
              CLASS_NAME: "Build_Wall_Window_8x4_05_C"
            },
            NORMAL_8x4_06: {
              TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Wall/Build_Wall_Window_8x4_06.Build_Wall_Window_8x4_06_C",
              CLASS_NAME: "Build_Wall_Window_8x4_06_C"
            },
            NORMAL_8x4_07: {
              TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Wall/Build_Wall_Window_8x4_07.Build_Wall_Window_8x4_07_C",
              CLASS_NAME: "Build_Wall_Window_8x4_07_C"
            },
            CONCRETE_8x4_01: {
              TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Wall/ConcreteWallSet/Build_Wall_Concrete_8x4_Window_01.Build_Wall_Concrete_8x4_Window_01_C",
              CLASS_NAME: "Build_Wall_Concrete_8x4_Window_01_C"
            },
            CONCRETE_8x4_02: {
              TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Wall/ConcreteWallSet/Build_Wall_Concrete_8x4_Window_02.Build_Wall_Concrete_8x4_Window_02_C",
              CLASS_NAME: "Build_Wall_Concrete_8x4_Window_02_C"
            },
            CONCRETE_8x4_03: {
              TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Wall/ConcreteWallSet/Build_Wall_Concrete_8x4_Window_03.Build_Wall_Concrete_8x4_Window_03_C",
              CLASS_NAME: "Build_Wall_Concrete_8x4_Window_03_C"
            },
            CONCRETE_8x4_04: {
              TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Wall/ConcreteWallSet/Build_Wall_Concrete_8x4_Window_04.Build_Wall_Concrete_8x4_Window_04_C",
              CLASS_NAME: "Build_Wall_Concrete_8x4_Window_04_C"
            },
            STEEL_8x4_01: {
              TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Wall/SteelWallSet/Build_SteelWall_8x4_Window_01.Build_SteelWall_8x4_Window_01_C",
              CLASS_NAME: "Build_SteelWall_8x4_Window_01_C"
            },
            STEEL_8x4_02: {
              TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Wall/SteelWallSet/Build_SteelWall_8x4_Window_02.Build_SteelWall_8x4_Window_02_C",
              CLASS_NAME: "Build_SteelWall_8x4_Window_02_C"
            },
            STEEL_8x4_03: {
              TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Wall/SteelWallSet/Build_SteelWall_8x4_Window_03.Build_SteelWall_8x4_Window_03_C",
              CLASS_NAME: "Build_SteelWall_8x4_Window_03_C"
            },
            STEEL_8x4_04: {
              TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Wall/SteelWallSet/Build_SteelWall_8x4_Window_04.Build_SteelWall_8x4_Window_04_C",
              CLASS_NAME: "Build_SteelWall_8x4_Window_04_C"
            }
          },
          TRIS: {
            NORMAL_8x1: {
              TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Wall/FicsitWallSet/Build_Wall_Orange_Tris_8x1.Build_Wall_Orange_Tris_8x1_C",
              CLASS_NAME: "Build_Wall_Orange_Tris_8x1_C"
            },
            NORMAL_8x2: {
              TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Wall/FicsitWallSet/Build_Wall_Orange_Tris_8x2.Build_Wall_Orange_Tris_8x2_C",
              CLASS_NAME: "Build_Wall_Orange_Tris_8x2_C"
            },
            NORMAL_8x4: {
              TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Wall/FicsitWallSet/Build_Wall_Orange_Tris_8x4.Build_Wall_Orange_Tris_8x4_C",
              CLASS_NAME: "Build_Wall_Orange_Tris_8x4_C"
            },
            NORMAL_8x8: {
              TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Wall/FicsitWallSet/Build_Wall_Orange_Tris_8x8.Build_Wall_Orange_Tris_8x8_C",
              CLASS_NAME: "Build_Wall_Orange_Tris_8x8_C"
            },
            CONCRETE_8x1: {
              TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Wall/ConcreteWallSet/Build_Wall_Concrete_Tris_8x1.Build_Wall_Concrete_Tris_8x1_C",
              CLASS_NAME: "Build_Wall_Concrete_Tris_8x1_C"
            },
            CONCRETE_8x2: {
              TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Wall/ConcreteWallSet/Build_Wall_Concrete_Tris_8x2.Build_Wall_Concrete_Tris_8x2_C",
              CLASS_NAME: "Build_Wall_Concrete_Tris_8x2_C"
            },
            CONCRETE_8x4: {
              TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Wall/ConcreteWallSet/Build_Wall_Concrete_Tris_8x4.Build_Wall_Concrete_Tris_8x4_C",
              CLASS_NAME: "Build_Wall_Concrete_Tris_8x4_C"
            },
            CONCRETE_8x8: {
              TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Wall/ConcreteWallSet/Build_Wall_Concrete_Tris_8x8.Build_Wall_Concrete_Tris_8x8_C",
              CLASS_NAME: "Build_Wall_Concrete_Tris_8x8_C"
            },
            STEEL_8x1: {
              TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Wall/SteelWallSet/Build_SteelWall_Tris_8x1.Build_SteelWall_Tris_8x1_C",
              CLASS_NAME: "Build_SteelWall_Tris_8x1_C"
            },
            STEEL_8x2: {
              TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Wall/SteelWallSet/Build_SteelWall_Tris_8x2.Build_SteelWall_Tris_8x2_C",
              CLASS_NAME: "Build_SteelWall_Tris_8x2_C"
            },
            STEEL_8x4: {
              TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Wall/SteelWallSet/Build_SteelWall_Tris_8x4.Build_SteelWall_Tris_8x4_C",
              CLASS_NAME: "Build_SteelWall_Tris_8x4_C"
            },
            STEEL_8x8: {
              TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Wall/SteelWallSet/Build_SteelWall_Tris_8x8.Build_SteelWall_Tris_8x8_C",
              CLASS_NAME: "Build_SteelWall_Tris_8x8_C"
            }
          },
          FLIP_TRIS: {
            NORMAL_8x1: {
              TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Wall/FicsitWallSet/Build_Wall_Orange_FlipTris_8x1.Build_Wall_Orange_FlipTris_8x1_C",
              CLASS_NAME: "Build_Wall_Orange_FlipTris_8x1_C"
            },
            NORMAL_8x2: {
              TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Wall/FicsitWallSet/Build_Wall_Orange_FlipTris_8x2.Build_Wall_Orange_FlipTris_8x2_C",
              CLASS_NAME: "Build_Wall_Orange_FlipTris_8x2_C"
            },
            NORMAL_8x4: {
              TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Wall/FicsitWallSet/Build_Wall_Orange_FlipTris_8x4.Build_Wall_Orange_FlipTris_8x4_C",
              CLASS_NAME: "Build_Wall_Orange_FlipTris_8x4_C"
            },
            NORMAL_8x8: {
              TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Wall/FicsitWallSet/Build_Wall_Orange_FlipTris_8x8.Build_Wall_Orange_FlipTris_8x8_C",
              CLASS_NAME: "Build_Wall_Orange_FlipTris_8x8_C"
            },
            CONCRETE_8x1: {
              TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Wall/ConcreteWallSet/Build_Wall_Concrete_FlipTris_8x1.Build_Wall_Concrete_FlipTris_8x1_C",
              CLASS_NAME: "Build_Wall_Concrete_FlipTris_8x1_C"
            },
            CONCRETE_8x2: {
              TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Wall/ConcreteWallSet/Build_Wall_Concrete_FlipTris_8x2.Build_Wall_Concrete_FlipTris_8x2_C",
              CLASS_NAME: "Build_Wall_Concrete_FlipTris_8x2_C"
            },
            CONCRETE_8x4: {
              TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Wall/ConcreteWallSet/Build_Wall_Concrete_FlipTris_8x4.Build_Wall_Concrete_FlipTris_8x4_C",
              CLASS_NAME: "Build_Wall_Concrete_FlipTris_8x4_C"
            },
            CONCRETE_8x8: {
              TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Wall/ConcreteWallSet/Build_Wall_Concrete_FlipTris_8x8.Build_Wall_Concrete_FlipTris_8x8_C",
              CLASS_NAME: "Build_Wall_Concrete_FlipTris_8x8_C"
            },
            STEEL_8x1: {
              TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Wall/SteelWallSet/Build_SteelWall_FlipTris_8x8.Build_SteelWall_FlipTris_8x1_C",
              CLASS_NAME: "Build_SteelWall_FlipTris_8x1_C"
            },
            STEEL_8x2: {
              TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Wall/SteelWallSet/Build_SteelWall_FlipTris_8x8.Build_SteelWall_FlipTris_8x2_C",
              CLASS_NAME: "Build_SteelWall_FlipTris_8x2_C"
            },
            STEEL_8x4: {
              TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Wall/SteelWallSet/Build_SteelWall_FlipTris_8x8.Build_SteelWall_FlipTris_8x4_C",
              CLASS_NAME: "Build_SteelWall_FlipTris_8x4_C"
            },
            STEEL_8x8: {
              TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Wall/SteelWallSet/Build_SteelWall_FlipTris_8x8.Build_SteelWall_FlipTris_8x8_C",
              CLASS_NAME: "Build_SteelWall_FlipTris_8x8_C"
            }
          },
          SLANTED: {
            NORMAL_8x4: {
              TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Wall/FicsitWallSet/Build_Wall_Orange_Angular_8x4.Build_Wall_Orange_Angular_8x4_C",
              CLASS_NAME: "Build_Wall_Orange_Angular_8x4_C"
            },
            NORMAL_8x8: {
              TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Wall/FicsitWallSet/Build_Wall_Orange_Angular_8x8.Build_Wall_Orange_Angular_8x8_C",
              CLASS_NAME: "Build_Wall_Orange_Angular_8x8_C"
            },
            CONCRETE_8x4: {
              TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Wall/ConcreteWallSet/Build_Wall_Concrete_Angular_8x4.Build_Wall_Concrete_Angular_8x4_C",
              CLASS_NAME: "Build_Wall_Concrete_Angular_8x4_C"
            },
            CONCRETE_8x8: {
              TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Wall/ConcreteWallSet/Build_Wall_Concrete_Angular_8x8.Build_Wall_Concrete_Angular_8x8_C",
              CLASS_NAME: "Build_Wall_Concrete_Angular_8x8_C"
            },
            STEEL_8x4: {
              TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Wall/SteelWallSet/Build_WallSet_Steel_Angular_8x4.Build_WallSet_Steel_Angular_8x4_C",
              CLASS_NAME: "Build_WallSet_Steel_Angular_8x4_C"
            },
            STEEL_8x8: {
              TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Wall/SteelWallSet/Build_WallSet_Steel_Angular_8x8.Build_WallSet_Steel_Angular_8x8_C",
              CLASS_NAME: "Build_WallSet_Steel_Angular_8x8_C"
            }
          },
          FRAME: {
            TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Wall/Build_Wall_Frame_01.Build_Wall_Frame_01_C",
            CLASS_NAME: "Build_Wall_Frame_01_C"
          }
        },
        ROOF: {
          OUTCORNER: {
            NORMAL_8x1: {
              TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Roof/Build_Roof_Orange_OutCorner_01.Build_Roof_Orange_OutCorner_01_C",
              CLASS_NAME: "Build_Roof_Orange_OutCorner_01_C"
            },
            NORMAL_8x2: {
              TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Roof/Build_Roof_Orange_OutCorner_02.Build_Roof_Orange_OutCorner_02_C",
              CLASS_NAME: "Build_Roof_Orange_OutCorner_02_C"
            },
            NORMAL_8x4: {
              TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Roof/Build_Roof_Orange_OutCorner_03.Build_Roof_Orange_OutCorner_03_C",
              CLASS_NAME: "Build_Roof_Orange_OutCorner_03_C"
            },
            TAR_8x1: {
              TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Roof/Build_Roof_Tar_OutCorner_01.Build_Roof_Tar_OutCorner_01_C",
              CLASS_NAME: "Build_Roof_Tar_OutCorner_01_C"
            },
            TAR_8x2: {
              TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Roof/Build_Roof_Tar_OutCorner_02.Build_Roof_Tar_OutCorner_02_C",
              CLASS_NAME: "Build_Roof_Tar_OutCorner_02_C"
            },
            TAR_8x4: {
              TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Roof/Build_Roof_Tar_OutCorner_03.Build_Roof_Tar_OutCorner_03_C",
              CLASS_NAME: "Build_Roof_Tar_OutCorner_03_C"
            },
            METAL_8x1: {
              TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Roof/Build_Roof_Metal_OutCorner_01.Build_Roof_Metal_OutCorner_01_C",
              CLASS_NAME: "Build_Roof_Metal_OutCorner_01_C"
            },
            METAL_8x2: {
              TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Roof/Build_Roof_Metal_OutCorner_02.Build_Roof_Metal_OutCorner_02_C",
              CLASS_NAME: "Build_Roof_Metal_OutCorner_02_C"
            },
            METAL_8x4: {
              TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Roof/Build_Roof_Metal_OutCorner_03.Build_Roof_Metal_OutCorner_03_C",
              CLASS_NAME: "Build_Roof_Metal_OutCorner_03_C"
            },
            GLASS_8x1: {
              TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Roof/Build_Roof_Window_OutCorner_01.Build_Roof_Window_OutCorner_01_C",
              CLASS_NAME: "Build_Roof_Window_OutCorner_01_C"
            },
            GLASS_8x2: {
              TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Roof/Build_Roof_Window_OutCorner_02.Build_Roof_Window_OutCorner_02_C",
              CLASS_NAME: "Build_Roof_Window_OutCorner_02_C"
            },
            GLASS_8x4: {
              TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Roof/Build_Roof_Window_OutCorner_03.Build_Roof_Window_OutCorner_03_C",
              CLASS_NAME: "Build_Roof_Window_OutCorner_03_C"
            }
          },
          INCORNER: {
            NORMAL_8x1: {
              TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Roof/Build_Roof_Orange_InCorner_01.Build_Roof_Orange_InCorner_01_C",
              CLASS_NAME: "Build_Roof_Orange_InCorner_01_C"
            },
            NORMAL_8x2: {
              TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Roof/Build_Roof_Orange_InCorner_02.Build_Roof_Orange_InCorner_02_C",
              CLASS_NAME: "Build_Roof_Orange_InCorner_02_C"
            },
            NORMAL_8x4: {
              TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Roof/Build_Roof_Orange_InCorner_03.Build_Roof_Orange_InCorner_03_C",
              CLASS_NAME: "Build_Roof_Orange_InCorner_03_C"
            },
            TAR_8x1: {
              TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Roof/Build_Roof_Tar_InCorner_01.Build_Roof_Tar_InCorner_01_C",
              CLASS_NAME: "Build_Roof_Tar_InCorner_01_C"
            },
            TAR_8x2: {
              TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Roof/Build_Roof_Tar_InCorner_02.Build_Roof_Tar_InCorner_02_C",
              CLASS_NAME: "Build_Roof_Tar_InCorner_02_C"
            },
            TAR_8x4: {
              TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Roof/Build_Roof_Tar_InCorner_03.Build_Roof_Tar_InCorner_03_C",
              CLASS_NAME: "Build_Roof_Tar_InCorner_03_C"
            },
            METAL_8x1: {
              TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Roof/Build_Roof_Metal_InCorner_01.Build_Roof_Metal_InCorner_01_C",
              CLASS_NAME: "Build_Roof_Metal_InCorner_01_C"
            },
            METAL_8x2: {
              TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Roof/Build_Roof_Metal_InCorner_02.Build_Roof_Metal_InCorner_02_C",
              CLASS_NAME: "Build_Roof_Metal_InCorner_02_C"
            },
            METAL_8x4: {
              TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Roof/Build_Roof_Metal_InCorner_03.Build_Roof_Metal_InCorner_03_C",
              CLASS_NAME: "Build_Roof_Metal_InCorner_03_C"
            },
            GLASS_8x1: {
              TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Roof/Build_Roof_Window_InCorner_01.Build_Roof_Window_InCorner_01_C",
              CLASS_NAME: "Build_Roof_Window_InCorner_01_C"
            },
            GLASS_8x2: {
              TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Roof/Build_Roof_Window_InCorner_02.Build_Roof_Window_InCorner_02_C",
              CLASS_NAME: "Build_Roof_Window_InCorner_02_C"
            },
            GLASS_8x4: {
              TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Roof/Build_Roof_Window_InCorner_03.Build_Roof_Window_InCorner_03_C",
              CLASS_NAME: "Build_Roof_Window_InCorner_03_C"
            }
          },
          SLANTED: {
            NORMAL_8x0: {
              TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Roof/Build_Roof_Orange_01.Build_Roof_Orange_01_C",
              CLASS_NAME: "Build_Roof_Orange_01_C"
            },
            NORMAL_8x1: {
              TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Roof/Build_Roof_Orange_02.Build_Roof_Orange_02_C",
              CLASS_NAME: "Build_Roof_Orange_02_C"
            },
            NORMAL_8x2: {
              TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Roof/Build_Roof_Orange_03.Build_Roof_Orange_03_C",
              CLASS_NAME: "Build_Roof_Orange_03_C"
            },
            NORMAL_8x4: {
              TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Roof/Build_Roof_Orange_04.Build_Roof_Orange_04_C",
              CLASS_NAME: "Build_Roof_Orange_04_C"
            },
            TAR_8x0: {
              TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Roof/Build_Roof_Tar_01.Build_Roof_Tar_01_C",
              CLASS_NAME: "Build_Roof_Tar_01_C"
            },
            TAR_8x1: {
              TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Roof/Build_Roof_Tar_02.Build_Roof_Tar_02_C",
              CLASS_NAME: "Build_Roof_Tar_02_C"
            },
            TAR_8x2: {
              TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Roof/Build_Roof_Tar_03.Build_Roof_Tar_03_C",
              CLASS_NAME: "Build_Roof_Tar_03_C"
            },
            TAR_8x4: {
              TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Roof/Build_Roof_Tar_04.Build_Roof_Tar_04_C",
              CLASS_NAME: "Build_Roof_Tar_04_C"
            },
            METAL_8x0: {
              TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Roof/Build_Roof_A_01.Build_Roof_A_01_C",
              CLASS_NAME: "Build_Roof_A_01_C"
            },
            METAL_8x1: {
              TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Roof/Build_Roof_A_02.Build_Roof_A_02_C",
              CLASS_NAME: "Build_Roof_A_02_C"
            },
            METAL_8x2: {
              TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Roof/Build_Roof_A_03.Build_Roof_A_03_C",
              CLASS_NAME: "Build_Roof_A_03_C"
            },
            METAL_8x4: {
              TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Roof/Build_Roof_A_04.Build_Roof_A_04_C",
              CLASS_NAME: "Build_Roof_A_04_C"
            },
            GLASS_8x0: {
              TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Roof/Build_Roof_Window_01.Build_Roof_Window_01_C",
              CLASS_NAME: "Build_Roof_Window_01_C"
            },
            GLASS_8x1: {
              TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Roof/Build_Roof_Window_02.Build_Roof_Window_02_C",
              CLASS_NAME: "Build_Roof_Window_02_C"
            },
            GLASS_8x2: {
              TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Roof/Build_Roof_Window_03.Build_Roof_Window_03_C",
              CLASS_NAME: "Build_Roof_Window_03_C"
            },
            GLASS_8x4: {
              TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Roof/Build_Roof_Window_04.Build_Roof_Window_04_C",
              CLASS_NAME: "Build_Roof_Window_04_C"
            }
          }
        },
        CATWALK: {
          STRAIGHT: {
            TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Catwalk/Build_CatwalkStraight.Build_CatwalkStraight_C",
            CLASS_NAME: "Build_CatwalkStraight_C"
          },
          CORNER: {
            TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Catwalk/Build_CatwalkCorner.Build_CatwalkCorner_C",
            CLASS_NAME: "Build_CatwalkCorner_C"
          },
          T_SECTION: {
            TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Catwalk/Build_CatwalkT.Build_CatwalkT_C",
            CLASS_NAME: "Build_CatwalkT_C"
          },
          RAMP: {
            TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Catwalk/Build_CatwalkRamp.Build_CatwalkRamp_C",
            CLASS_NAME: "Build_CatwalkRamp_C"
          },
          STAIRS: {
            TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Catwalk/Build_CatwalkStairs.Build_CatwalkStairs_C",
            CLASS_NAME: "Build_CatwalkStairs_C"
          },
          CROSSING: {
            TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Catwalk/Build_CatwalkCross.Build_CatwalkCross_C",
            CLASS_NAME: "Build_CatwalkCross_C"
          }
        },
        WALKWAY: {
          STRAIGHT: {
            TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Walkway/Build_WalkwayStraight.Build_WalkwayStraight_C",
            CLASS_NAME: "Build_WalkwayStraight_C"
          },
          T_RUN: {
            TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Walkway/Build_WalkwayTrun.Build_WalkwayTrun_C",
            CLASS_NAME: "Build_WalkwayTrun_C"
          },
          T_WALKWAY: {
            TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Walkway/Build_WalkwayT.Build_WalkwayT_C",
            CLASS_NAME: "Build_WalkwayT_C"
          },
          CROSS: {
            TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Walkway/Build_WalkwayCross.Build_WalkwayCross_C",
            CLASS_NAME: "Build_WalkwayCross_C"
          },
          RAMP: {
            TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Walkway/Build_WalkwayRamp.Build_WalkwayRamp_C",
            CLASS_NAME: "Build_WalkwayRamp_C"
          }
        },
        RAILING: {
          FENCE: {
            TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Fence/Build_Fence_01.Build_Fence_01_C",
            CLASS_NAME: "Build_Fence_01_C"
          },
          RAILING: {
            TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Fence/Build_Railing_01.Build_Railing_01_C",
            CLASS_NAME: "Build_Railing_01_C"
          },
          BARRIER: {
            TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Fence/Build_Concrete_Barrier_01.Build_Concrete_Barrier_01_C",
            CLASS_NAME: "Build_Concrete_Barrier_01_C"
          },
          BARRIER_LOW: {
            TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Barrier/Build_Barrier_Low_01.Build_Barrier_Low_01_C",
            CLASS_NAME: "Build_Barrier_Low_01_C"
          },
          BARRIER_TALL: {
            TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Barrier/Build_Barrier_Tall_01.Build_Barrier_Tall_01_C",
            CLASS_NAME: "Build_Barrier_Tall_01_C"
          },
          TARPFENCE: {
            TYPE_PATH: "/Game/FactoryGame/Buildable/Building/TarpFence/Build_TarpFence.Build_TarpFence_C",
            CLASS_NAME: "Build_TarpFence_C"
          },
          CHAIN_LINK_FENCE: {
            TYPE_PATH: "/Game/FactoryGame/Buildable/Building/TarpFence/Build_ChainLinkFence.Build_ChainLinkFence_C",
            CLASS_NAME: "Build_ChainLinkFence_C"
          },
          BARRIER_CORNER: {
            TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Fence/Build_Barrier_Corner.Build_Barrier_Corner_C",
            CLASS_NAME: "Build_Barrier_Corner_C"
          }
        },
        WORKSHOP: {
          TYPE_PATH: "/Game/FactoryGame/Buildable/Factory/Workshop/Build_Workshop.Build_Workshop_C",
          CLASS_NAME: "Build_Workshop_C"
        },
        LADDER: {
          TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Ladder/Build_Ladder.Build_Ladder_C",
          CLASS_NAME: "Build_Ladder_C"
        },
        PILLAR: {
          BASE: {
            TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Foundation/Build_PillarBase.Build_PillarBase_C",
            CLASS_NAME: "Build_PillarBase_C"
          },
          BASE_SMALL: {
            TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Pillars/Build_PillarBase_Small.Build_PillarBase_Small_C",
            CLASS_NAME: "Build_PillarBase_Small_C"
          },
          MIDDLE_METAL: {
            TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Foundation/Build_PillarMiddle.Build_PillarMiddle_C",
            CLASS_NAME: "Build_PillarMiddle_C"
          },
          MIDDLE_CONCRETE: {
            TYPA_PATH: "/Game/FactoryGame/Buildable/Building/Foundation/Build_PillarMiddle_Concrete.Build_PillarMiddle_Concrete_C",
            CLASS_NAME: "Build_PillarMiddle_Concrete_C"
          },
          MIDDLE_FRAME: {
            TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Foundation/Build_PillarMiddle_Frame.Build_PillarMiddle_Frame_C",
            CLASS_NAME: "Build_PillarMiddle_Frame_C"
          },
          SMALL_METAL: {
            TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Pillars/Build_Pillar_Small_Metal.Build_Pillar_Small_Metal_C",
            CLASS_NAME: "Build_Pillar_Small_Metal_C"
          },
          SMALL_CONCRETE: {
            TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Pillars/Build_Pillar_Small_Concrete.Build_Pillar_Small_Concrete_C",
            CLASS_NAME: "Build_Pillar_Small_Concrete_C"
          },
          SMALL_FRAME: {
            TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Pillars/Build_Pillar_Small_Frame.Build_Pillar_Small_Frame_C",
            CLASS_NAME: "Build_Pillar_Small_Frame_C"
          }
        },
        BEAM: {
          PAINTED: {
            TYPE_PATH: "/Game/FactoryGame/Prototype/Buildable/Beams/Build_Beam_Painted.Build_Beam_Painted_C",
            CLASS_NAME: "Build_Beam_Painted_C",
            RECIPE: "/Game/FactoryGame/Prototype/Buildable/Beams/Recipe_Beam_Painted.Recipe_Beam_Painted_C"
          },
          METAL: {
            TYPE_PATH: "/Game/FactoryGame/Prototype/Buildable/Beams/Build_Beam.Build_Beam_C",
            CLASS_NAME: "Build_Beam_C",
            RECIPE: "/Game/FactoryGame/Prototype/Buildable/Beams/Recipe_Beam.Recipe_Beam_C"
          },
          CONNECTOR: {
            TYPE_PATH: "/Game/FactoryGame/Prototype/Buildable/Beams/Build_Beam_Connector.Build_Beam_Connector_C",
            CLASS_NAME: "Build_Beam_Connector_C"
          },
          CONNECTOR_DOUBLE: {
            TYPE_PATH: "/Game/FactoryGame/Prototype/Buildable/Beams/Build_Beam_Connector_Double.Build_Beam_Connector_Double_C",
            CLASS_NAME: "Build_Beam_Connector_Double_C"
          },
          SUPPORT: {
            TYPE_PATH: "/Game/FactoryGame/Prototype/Buildable/Beams/Build_Beam_Support.Build_Beam_Support_C",
            CLASS_NAME: "Build_Beam_Support_C"
          },
          CABLE: {
            TYPE_PATH: "/Game/FactoryGame/Prototype/Buildable/Beams/Build_Beam_Cable.Build_Beam_Cable_C",
            CLASS_NAME: "Build_Beam_Cable_C",
            RECIPE: "/Game/FactoryGame/Prototype/Buildable/Beams/Recipe_Beam_Cable.Recipe_Beam_Cable_C"
          },
          CABLE_CLUSTER: {
            TYPE_PATH: "/Game/FactoryGame/Prototype/Buildable/Beams/Build_Beam_Cable_Cluster.Build_Beam_Cable_Cluster_C",
            CLASS_NAME: "Build_Beam_Cable_Cluster_C"
          },
          CONCRETE: {
            TYPE_PATH: "/Game/FactoryGame/Prototype/Buildable/Beams/Build_Beam_Concrete.Build_Beam_Concrete_C",
            CLASS_NAME: "Build_Beam_Concrete_C"
          },
          SHELF: {
            TYPE_PATH: "/Game/FactoryGame/Prototype/Buildable/Beams/Build_Beam_Shelf.Build_Beam_Shelf_C",
            CLASS_NAME: "Build_Beam_Shelf_C"
          },
          H: {
            TYPE_PATH: "/Game/FactoryGame/Prototype/Buildable/Beams/Build_Beam_H.Build_Beam_H_C",
            CLASS_NAME: "Build_Beam_H_C"
          },
          BUILDABLE_BEAM_LIGHTWEIGHT_DATA: {
            TYPE_PATH: "/Script/FactoryGame.BuildableBeamLightweightData"
          }
        },
        POWER_POLE: {
          POWER_POLE_MK1: {
            TYPE_PATH: "/Game/FactoryGame/Buildable/Factory/PowerPoleMk1/Build_PowerPoleMk1.Build_PowerPoleMk1_C",
            CLASS_NAME: "Build_PowerPoleMk1_C"
          },
          POWER_POLE_MK2: {
            TYPE_PATH: "/Game/FactoryGame/Buildable/Factory/PowerPoleMk2/Build_PowerPoleMk2.Build_PowerPoleMk2_C",
            CLASS_NAME: "Build_PowerPoleMk2_C"
          },
          POWER_POLE_MK3: {
            TYPE_PATH: "/Game/FactoryGame/Buildable/Factory/PowerPoleMk3/Build_PowerPoleMk3.Build_PowerPoleMk3_C",
            CLASS_NAME: "Build_PowerPoleMk3_C"
          },
          POWER_POLE_WALL_MK1: {
            TYPE_PATH: "/Game/FactoryGame/Buildable/Factory/PowerPoleWall/Build_PowerPoleWall.Build_PowerPoleWall_C",
            CLASS_NAME: "Build_PowerPoleWall_C"
          },
          POWER_POLE_WALL_MK2: {
            TYPE_PATH: "/Game/FactoryGame/Buildable/Factory/PowerPoleWall/Build_PowerPoleWall_Mk2.Build_PowerPoleWall_Mk2_C",
            CLASS_NAME: "Build_PowerPoleWall_Mk2_C"
          }
        },
        POWER_LINE: {
          POWER_LINE: {
            TYPE_PATH: "/Game/FactoryGame/Buildable/Factory/PowerLine/Build_PowerLine.Build_PowerLine_C",
            CLASS_NAME: "Build_PowerLine_C"
          },
          POWER_LINE_XMAS: {
            TYPE_PATH: "/Game/FactoryGame/Events/Christmas/Buildings/PowerLineLights/Build_XmassLightsLine.Build_XmassLightsLine_C",
            CLASS_NAME: "Build_XmassLightsLine_C"
          }
        },
        CHRISTMAS_TREE: {
          TYPE_PATH: "/Game/FactoryGame/Events/Christmas/Buildings/TreeDecor/Build_XmassTree.Build_XmassTree_C"
        },
        TRAIN: {
          TRAIN_STATION_IDENTIFIER: {
            TYPE_PATH: "/Script/FactoryGame.FGTrainStationIdentifier"
          },
          TRAIN_STATION: {
            TYPE_PATH: "/Game/FactoryGame/Buildable/Factory/Train/Station/Build_TrainStation.Build_TrainStation_C"
          }
        },
        RAILROAD: {
          TYPE_PATH: "/Game/FactoryGame/Buildable/Factory/Train/Track/Build_RailroadTrack.Build_RailroadTrack_C",
          CLASS_NAME: "Build_RailroadTrack_C",
          RECIPE: "/Game/FactoryGame/Recipes/Buildings/Recipe_RailroadTrack.Recipe_RailroadTrack_C"
        },
        RAILROAD_STOP: {
          TYPE_PATH: "/Game/FactoryGame/Buildable/Factory/Train/EndStop/Build_RailroadEndStop.Build_RailroadEndStop_C",
          CLASS_NAME: "Build_RailroadEndStop_C"
        },
        HUB_TERMINAL: {
          TYPE_PATH: "/Game/FactoryGame/Buildable/Factory/HubTerminal/Build_HubTerminal.Build_HubTerminal_C",
          CLASS_NAME: "Build_HubTerminal_C"
        },
        HUB_TRADEPOST: {
          TYPE_PATH: "/Game/FactoryGame/Buildable/Factory/TradingPost/Build_TradingPost.Build_TradingPost_C",
          CLASS_NAME: "Build_TradingPost_C"
        },
        LOOKOUT_TOWER: {
          TYPE_PATH: "/Game/FactoryGame/Buildable/Factory/LookoutTower/Build_LookoutTower.Build_LookoutTower_C",
          CLASS_NAME: "Build_LookoutTower_C"
        },
        RAILROAD_SIGNALS: {
          BLOCK_SIGNAL: {
            TYPE_PATH: "/Game/FactoryGame/Buildable/Factory/Train/Signal/Build_RailroadBlockSignal.Build_RailroadBlockSignal_C"
          },
          PATH_SIGNAL: {
            TYPE_PATH: "/Game/FactoryGame/Buildable/Factory/Train/Signal/Build_RailroadPathSignal.Build_RailroadPathSignal_C"
          }
        },
        RAILROAD_INTEGRATED: {
          TYPE_PATH: "/Game/FactoryGame/Buildable/Factory/Train/Track/Build_RailroadTrackIntegrated.Build_RailroadTrackIntegrated_C",
          CLASS_NAME: "Build_RailroadTrackIntegrated_C"
        },
        DRONE: {
          DRONE_STATION_INFO: {
            TYPE_PATH: "/Script/FactoryGame.FGDroneStationInfo"
          },
          DRONE_STATION: {
            TYPE_PATH: "/Game/FactoryGame/Buildable/Factory/DroneStation/Build_DroneStation.Build_DroneStation_C"
          },
          DRONE_TRANSPORT: {
            TYPE_PATH: "/Game/FactoryGame/Buildable/Factory/DroneStation/BP_DroneTransport.BP_DroneTransport_C"
          }
        },
        DROP_POD: {
          TYPE_PATH: "/Game/FactoryGame/World/Benefit/DropPod/BP_DropPod.BP_DropPod_C",
          CLASS_NAME: "BP_DropPod_C"
        },
        VEHICLE: {
          DRIVING_TARGET_LIST: {
            TYPE_PATH: "/Script/FactoryGame.FGDrivingTargetList"
          },
          CYBER_WAGON: {
            TYPE_PATH: "/Game/FactoryGame/Buildable/Vehicle/Cyberwagon/Testa_BP_WB.Testa_BP_WB_C",
            CLASS_NAME: "Testa_BP_WB_C"
          },
          FACTORY_CART: {
            TYPE_PATH: "/Game/FactoryGame/Buildable/Vehicle/Golfcart/BP_Golfcart.BP_Golfcart_C",
            CLASS_NAME: "BP_Golfcart_C"
          },
          FACTORY_CART_GOLD: {
            TYPE_PATH: "/Game/FactoryGame/Buildable/Vehicle/Golfcart/BP_GolfcartGold.BP_GolfcartGold_C",
            CLASS_NAME: "BP_GolfcartGold_C"
          },
          EXPLORER: {
            TYPE_PATH: "/Game/FactoryGame/Buildable/Vehicle/Explorer/BP_Explorer.BP_Explorer_C",
            CLASS_NAME: "BP_Explorer_C"
          },
          TRUCK: {
            TYPE_PATH: "/Game/FactoryGame/Buildable/Vehicle/Truck/BP_Truck.BP_Truck_C",
            CLASS_NAME: "BP_Truck_C"
          },
          TRACTOR: {
            TYPE_PATH: "/Game/FactoryGame/Buildable/Vehicle/Tractor/BP_Tractor.BP_Tractor_C",
            CLASS_NAME: "BP_Tractor_C"
          },
          TRAIN: {
            LOCOMOTIVE: {
              TYPE_PATH: "/Game/FactoryGame/Buildable/Vehicle/Train/Locomotive/BP_Locomotive.BP_Locomotive_C"
            },
            FREIGHT_WAGON: {
              TYPE_PATH: "/Game/FactoryGame/Buildable/Vehicle/Train/Wagon/BP_FreightWagon.BP_FreightWagon_C"
            }
          }
        },
        VENT: {
          LARGE_FAN: {
            TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Vent/Build_LargeFan.Build_LargeFan_C",
            CLASS_NAME: "Build_LargeFan_C"
          },
          LARGE_VENT: {
            TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Vent/Build_LargeVent.Build_LargeVent_C",
            CLASS_NAME: "Build_LargeVent_C"
          }
        },
        CONVEYOR: {
          BELT_REGEX: /^\/Game\/FactoryGame\/Buildable\/Factory\/(ConveyorBeltMk[0-9]+)\/Build_(\1)\.Build_(\1)_C$/,
          LIFT_REGEX: /^\/Game\/FactoryGame\/Buildable\/Factory\/(ConveyorLiftMk[0-9]+)\/Build_(\1)\.Build_(\1)_C$/,
          BELT_MK1: {
            TYPE_PATH: "/Game/FactoryGame/Buildable/Factory/ConveyorBeltMk1/Build_ConveyorBeltMk1.Build_ConveyorBeltMk1_C",
            CLASS_NAME: "Build_ConveyorBeltMk1_C",
            RECIPE: "/Game/FactoryGame/Recipes/Buildings/Recipe_ConveyorBeltMk1.Recipe_ConveyorBeltMk1_C"
          },
          BELT_MK2: {
            TYPE_PATH: "/Game/FactoryGame/Buildable/Factory/ConveyorBeltMk2/Build_ConveyorBeltMk2.Build_ConveyorBeltMk2_C",
            CLASS_NAME: "Build_ConveyorBeltMk2_C"
          },
          BELT_MK3: {
            TYPE_PATH: "/Game/FactoryGame/Buildable/Factory/ConveyorBeltMk3/Build_ConveyorBeltMk3.Build_ConveyorBeltMk3_C",
            CLASS_NAME: "Build_ConveyorBeltMk3_C"
          },
          BELT_MK4: {
            TYPE_PATH: "/Game/FactoryGame/Buildable/Factory/ConveyorBeltMk4/Build_ConveyorBeltMk4.Build_ConveyorBeltMk4_C",
            CLASS_NAME: "Build_ConveyorBeltMk4_C"
          },
          BELT_MK5: {
            TYPE_PATH: "/Game/FactoryGame/Buildable/Factory/ConveyorBeltMk5/Build_ConveyorBeltMk5.Build_ConveyorBeltMk5_C",
            CLASS_NAME: "Build_ConveyorBeltMk5_C"
          },
          BELT_MK6: {
            TYPE_PATH: "/Game/FactoryGame/Buildable/Factory/ConveyorBeltMk6/Build_ConveyorBeltMk6.Build_ConveyorBeltMk6_C",
            CLASS_NAME: "Build_ConveyorBeltMk6_C"
          },
          LIFT_MK1: {
            TYPE_PATH: "/Game/FactoryGame/Buildable/Factory/ConveyorLiftMk1/Build_ConveyorLiftMk1.Build_ConveyorLiftMk1_C",
            CLASS_NAME: "Build_ConveyorLiftMk1_C"
          },
          LIFT_MK2: {
            TYPE_PATH: "/Game/FactoryGame/Buildable/Factory/ConveyorLiftMk2/Build_ConveyorLiftMk2.Build_ConveyorLiftMk2_C",
            CLASS_NAME: "Build_ConveyorLiftMk2_C"
          },
          LIFT_MK3: {
            TYPE_PATH: "/Game/FactoryGame/Buildable/Factory/ConveyorLiftMk3/Build_ConveyorLiftMk3.Build_ConveyorLiftMk3_C",
            CLASS_NAME: "Build_ConveyorLiftMk3_C"
          },
          LIFT_MK4: {
            TYPE_PATH: "/Game/FactoryGame/Buildable/Factory/ConveyorLiftMk4/Build_ConveyorLiftMk4.Build_ConveyorLiftMk4_C",
            CLASS_NAME: "Build_ConveyorLiftMk4_C"
          },
          LIFT_MK5: {
            TYPE_PATH: "/Game/FactoryGame/Buildable/Factory/ConveyorLiftMk5/Build_ConveyorLiftMk5.Build_ConveyorLiftMk5_C",
            CLASS_NAME: "Build_ConveyorLiftMk5_C"
          },
          LIFT_MK6: {
            TYPE_PATH: "/Game/FactoryGame/Buildable/Factory/ConveyorLiftMk6/Build_ConveyorLiftMk6.Build_ConveyorLiftMk6_C",
            CLASS_NAME: "Build_ConveyorLiftMk6_C"
          },
          MONITOR: {
            TYPE_PATH: "/Game/FactoryGame/Buildable/Factory/ConveyorMonitor/Build_ConveyorMonitor.Build_ConveyorMonitor_C",
            CLASS_NAME: "Build_ConveyorMonitor_C"
          },
          PRIORITY_MERGER: {
            TYPE_PATH: "/Game/FactoryGame/Buildable/Factory/CA_MergerPriority/Build_ConveyorAttachmentMergerPriority.Build_ConveyorAttachmentMergerPriority_C",
            CLASS_NAME: "Build_ConveyorAttachmentMergerPriority_C"
          }
        },
        PIPELINE: {
          PIPELINE_MK1: {
            TYPE_PATH: "/Game/FactoryGame/Buildable/Factory/Pipeline/Build_Pipeline.Build_Pipeline_C"
          },
          PIPELINE_MK2: {
            TYPE_PATH: "/Game/FactoryGame/Buildable/Factory/PipelineMk2/Build_PipelineMK2.Build_PipelineMK2_C"
          },
          PIPELINE_NETWORK: {
            TYPE_PATH: "/Script/FactoryGame.FGPipeNetwork"
          }
        },
        RADAR_TOWER: {
          TYPE_PATH: "/Game/FactoryGame/Buildable/Factory/RadarTower/Build_RadarTower.Build_RadarTower_C",
          CLASS_NAME: "Build_RadarTower_C"
        },
        PROJECT_ASSEMBLY: {
          TYPE_PATH: "/Game/FactoryGame/Buildable/Factory/ProjectAssembly/BP_ProjectAssembly.BP_ProjectAssembly_C",
          CLASS_NAME: "BP_ProjectAssembly_C"
        },
        SPACE_ELEVATOR: {
          TYPE_PATH: "/Game/FactoryGame/Buildable/Factory/SpaceElevator/Build_SpaceElevator.Build_SpaceElevator_C",
          CLASS_NAME: "Build_SpaceElevator_C"
        },
        EXTRACTOR: {
          MINER_MK_1: {
            TYPE_PATH: "/Game/FactoryGame/Buildable/Factory/MinerMK1/Build_MinerMk1.Build_MinerMk1_C"
          },
          MINER_MK_2: {
            TYPE_PATH: "/Game/FactoryGame/Buildable/Factory/MinerMk2/Build_MinerMk2.Build_MinerMk2_C"
          },
          MINER_MK_3: {
            TYPE_PATH: "/Game/FactoryGame/Buildable/Factory/MinerMk3/Build_MinerMk3.Build_MinerMk3_C"
          },
          WATER_EXTRACTOR: {
            TYPE_PATH: "/Game/FactoryGame/Buildable/Factory/WaterPump/Build_WaterPump.Build_WaterPump_C"
          },
          OIL_EXTRACTOR: {
            TYPE_PATH: "/Game/FactoryGame/Buildable/Factory/OilPump/Build_OilPump.Build_OilPump_C"
          },
          WELL_PRESSURIZER: {
            TYPE_PATH: "/Game/FactoryGame/Buildable/Factory/FrackingSmasher/Build_FrackingSmasher.Build_FrackingSmasher_C"
          },
          WELL_EXTRACTOR: {
            TYPE_PATH: "/Game/FactoryGame/Buildable/Factory/FrackingExtractor/Build_FrackingExtractor.Build_FrackingExtractor_C"
          },
          GIFT_PRODUCER: {
            TYPE_PATH: "/Game/FactoryGame/Buildable/Factory/Holiday/Build_TreeGiftProducer/Build_TreeGiftProducer.Build_TreeGiftProducer_C"
          }
        },
        SHELF: {
          TYPE_PATH: "/Game/FactoryGame/Buildable/Building/StackableShelf/Build_StackableShelf.Build_StackableShelf_C",
          CLASS_NAME: "Build_StackableShelf_C"
        },
        FACTORY: {
          CONSTRUCTOR: {
            TYPE_PATH: "/Game/FactoryGame/Buildable/Factory/ConstructorMk1/Build_ConstructorMk1.Build_ConstructorMk1_C"
          },
          SMELTER: {
            TYPE_PATH: "/Game/FactoryGame/Buildable/Factory/SmelterMk1/Build_SmelterMk1.Build_SmelterMk1_C"
          },
          REFINERY: {
            TYPE_PATH: "/Game/FactoryGame/Buildable/Factory/OilRefinery/Build_OilRefinery.Build_OilRefinery_C"
          },
          BLENDER: {
            TYPE_PATH: "/Game/FactoryGame/Buildable/Factory/Blender/Build_Blender.Build_Blender_C"
          },
          ASSEMBLER: {
            TYPE_PATH: "/Game/FactoryGame/Buildable/Factory/AssemblerMk1/Build_AssemblerMk1.Build_AssemblerMk1_C"
          },
          MANUFACTURER: {
            TYPE_PATH: "/Game/FactoryGame/Buildable/Factory/ManufacturerMk1/Build_ManufacturerMk1.Build_ManufacturerMk1_C"
          },
          FOUNDRY: {
            TYPE_PATH: "/Game/FactoryGame/Buildable/Factory/FoundryMk1/Build_FoundryMk1.Build_FoundryMk1_C"
          },
          PACKAGER: {
            TYPE_PATH: "/Game/FactoryGame/Buildable/Factory/Packager/Build_Packager.Build_Packager_C"
          },
          PARTICLE_ACCELERATOR: {
            TYPE_PATH: "/Game/FactoryGame/Buildable/Factory/HadronCollider/Build_HadronCollider.Build_HadronCollider_C"
          },
          CONVERTER: {
            TYPE_PATH: "/Game/FactoryGame/Buildable/Factory/Converter/Build_Converter.Build_Converter_C"
          },
          QUANTUM_ENCODER: {
            TYPE_PATH: "/Game/FactoryGame/Buildable/Factory/QuantumEncoder/Build_QuantumEncoder.Build_QuantumEncoder_C",
            CLASS_NAME: "Build_QuantumEncoder_C"
          }
        },
        POWER_GENERATORS: {
          COAL: {
            TYPE_PATH: "/Game/FactoryGame/Buildable/Factory/GeneratorCoal/Build_GeneratorCoal.Build_GeneratorCoal_C",
            CLASS_NAME: "Build_GeneratorCoal_C"
          },
          FUEL: {
            TYPE_PATH: "/Game/FactoryGame/Buildable/Factory/GeneratorFuel/Build_GeneratorFuel.Build_GeneratorFuel_C",
            CLASS_NAME: "Build_GeneratorFuel_C"
          },
          BIOMASS_AUTOMATED: {
            TYPE_PATH: "/Game/FactoryGame/Buildable/Factory/GeneratorBiomass/Build_GeneratorBiomass_Automated.Build_GeneratorBiomass_Automated_C",
            CLASS_NAME: "Build_GeneratorBiomass_Automated_C"
          },
          BIOMASS_INTEGRATED: {
            TYPE_PATH: "/Game/FactoryGame/Buildable/Factory/GeneratorBiomass/Build_GeneratorIntegratedBiomass.Build_GeneratorIntegratedBiomass_C",
            CLASS_NAME: "Build_GeneratorIntegratedBiomass_C"
          },
          POWER_STORAGE: {
            TYPE_PATH: "/Game/FactoryGame/Buildable/Factory/PowerStorage/Build_PowerStorageMk1.Build_PowerStorageMk1_C",
            CLASS_NAME: "Build_PowerStorageMk1_C"
          },
          NUCLEAR: {
            TYPE_PATH: "/Game/FactoryGame/Buildable/Factory/GeneratorNuclear/Build_GeneratorNuclear.Build_GeneratorNuclear_C",
            CLASS_NAME: "Build_GeneratorNuclear_C"
          },
          ALIEN_POWER_BUILDING: {
            TYPE_PATH: "/Game/FactoryGame/Buildable/Factory/AlienPower/Build_AlienPowerBuilding.Build_AlienPowerBuilding_C",
            CLASS_NAME: "Build_AlienPowerBuilding_C"
          }
        },
        STORAGE: {
          CONTAINER_MK_1: {
            TYPE_PATH: "/Game/FactoryGame/Buildable/Factory/StorageContainerMk1/Build_StorageContainerMk1.Build_StorageContainerMk1_C",
            CLASS_NAME: "Build_StorageContainerMk1_C"
          },
          CONTAINER_MK_2: {
            TYPE_PATH: "/Game/FactoryGame/Buildable/Factory/StorageContainerMk2/Build_StorageContainerMk2.Build_StorageContainerMk2_C",
            CLASS_NAME: "Build_StorageContainerMk2_C"
          },
          CENTRAL_STORAGE: {
            TYPE_PATH: "/Game/FactoryGame/Buildable/Factory/CentralStorage/Build_CentralStorage.Build_CentralStorage_C",
            CLASS_NAME: "Build_CentralStorage_C"
          },
          FLUID_BUFFER_MK_1: {
            TYPE_PATH: "/Game/FactoryGame/Buildable/Factory/StorageTank/Build_PipeStorageTank.Build_PipeStorageTank_C",
            CLASS_NAME: "Build_PipeStorageTank_C",
            RECIPE: "/Game/FactoryGame/Recipes/Buildings/Recipe_PipeStorageTank.Recipe_PipeStorageTank_C"
          },
          FLUID_BUFFER_MK_2: {
            TYPE_PATH: "/Game/FactoryGame/Buildable/Factory/IndustrialFluidContainer/Build_IndustrialTank.Build_IndustrialTank_C",
            CLASS_NAME: "Build_IndustrialTank_C",
            RECIPE: "/Game/FactoryGame/Recipes/Buildings/Recipe_IndustrialTank.Recipe_IndustrialTank_C"
          },
          PLAYER_CRATE: {
            TYPE_PATH: "/Game/FactoryGame/-Shared/Crate/BP_Crate.BP_Crate_C",
            CLASS_NAME: "BP_Crate_C"
          },
          PLAYER_STORAGE_CRATE: {
            TYPE_PATH: "/Game/FactoryGame/Buildable/Factory/StoragePlayer/Build_StoragePlayer.Build_StoragePlayer_C",
            CLASS_NAME: "Build_StoragePlayer_C"
          },
          STORAGE_CRATE_INTEGRATED: {
            TYPE_PATH: "/Game/FactoryGame/Buildable/Factory/StoragePlayer/Build_StorageIntegrated.Build_StorageIntegrated_C",
            CLASS_NAME: "Build_StorageIntegrated_C"
          },
          PLAYER_HAZARD_CRATE: {
            TYPE_PATH: "/Game/FactoryGame/Buildable/Factory/StoragePlayer/Build_StorageHazard.Build_StorageHazard_C",
            CLASS_NAME: "Build_StorageHazard_C",
            RECIPE: "/Game/FactoryGame/Recipes/Buildings/Recipe_StorageHazard.Recipe_StorageHazard_C"
          },
          PLAYER_MEDICAL_CRATE: {
            TYPE_PATH: "/Game/FactoryGame/Buildable/Factory/StoragePlayer/Build_StorageMedkit.Build_StorageMedkit_C",
            CLASS_NAME: "Build_StorageMedkit_C"
          }
        },
        POTTY: {
          TYPE_PATH: "/Game/FactoryGame/Buildable/Building/Potty/BUILD_Potty_mk1.BUILD_Potty_mk1_C",
          CLASS_NAME: "BUILD_Potty_mk1_C"
        },
        SIGN: {
          LARGE: {
            TYPE_PATH: "/Game/FactoryGame/Buildable/Factory/SignDigital/Build_StandaloneWidgetSign_Large.Build_StandaloneWidgetSign_Large_C",
            CLASS_NAME: "Build_StandaloneWidgetSign_Large_C"
          },
          HUGE: {
            TYPE_PATH: "/Game/FactoryGame/Buildable/Factory/SignDigital/Build_StandaloneWidgetSign_Huge.Build_StandaloneWidgetSign_Huge_C",
            CLASS_NAME: "Build_StandaloneWidgetSign_Huge_C"
          },
          SMALL: {
            TYPE_PATH: "/Game/FactoryGame/Buildable/Factory/SignDigital/Build_StandaloneWidgetSign_Small.Build_StandaloneWidgetSign_Small_C",
            CLASS_NAME: "Build_StandaloneWidgetSign_Small_C",
            RECIPE: "/Game/FactoryGame/Recipes/Buildings/Recipe_StandaloneWidgetSign_Small.Recipe_StandaloneWidgetSign_Small_C",
            PREFAB_LAYOUT: "/Game/FactoryGame/Interface/UI/InGame/Signs/SignLayouts/BPW_Sign4x1_1.BPW_Sign4x1_1_C"
          },
          SMALL_WIDE: {
            TYPE_PATH: "/Game/FactoryGame/Buildable/Factory/SignDigital/Build_StandaloneWidgetSign_SmallWide.Build_StandaloneWidgetSign_SmallWide_C",
            CLASS_NAME: "Build_StandaloneWidgetSign_SmallWide_C",
            RECIPE: "/Game/FactoryGame/Recipes/Buildings/Recipe_StandaloneWidgetSign_SmallWide.Recipe_StandaloneWidgetSign_SmallWide_C",
            PREFAB_LAYOUT: "/Game/FactoryGame/Interface/UI/InGame/Signs/SignLayouts/BPW_Sign4x1_1.BPW_Sign4x1_1_C"
          },
          SMALL_VERY_WIDE: {
            TYPE_PATH: "/Game/FactoryGame/Buildable/Factory/SignDigital/Build_StandaloneWidgetSign_SmallVeryWide.Build_StandaloneWidgetSign_SmallVeryWide_C",
            CLASS_NAME: "Build_StandaloneWidgetSign_SmallVeryWide_C"
          },
          SQUARE_TINY: {
            TYPE_PATH: "/Game/FactoryGame/Buildable/Factory/SignDigital/Build_StandaloneWidgetSign_Square_Tiny.Build_StandaloneWidgetSign_Square_Tiny_C",
            CLASS_NAME: "Build_StandaloneWidgetSign_Square_Tiny_C"
          },
          SQUARE_SMALL: {
            TYPE_PATH: "/Game/FactoryGame/Buildable/Factory/SignDigital/Build_StandaloneWidgetSign_Square_Small.Build_StandaloneWidgetSign_Square_Small_C",
            CLASS_NAME: "Build_StandaloneWidgetSign_Square_Small_C"
          },
          SQUARE: {
            TYPE_PATH: "/Game/FactoryGame/Buildable/Factory/SignDigital/Build_StandaloneWidgetSign_Square.Build_StandaloneWidgetSign_Square_C",
            CLASS_NAME: "Build_StandaloneWidgetSign_Square_C"
          },
          MEDIUM: {
            TYPE_PATH: "/Game/FactoryGame/Buildable/Factory/SignDigital/Build_StandaloneWidgetSign_Medium.Build_StandaloneWidgetSign_Medium_C",
            CLASS_NAME: "Build_StandaloneWidgetSign_Medium_C"
          },
          PORTRAIT: {
            TYPE_PATH: "/Game/FactoryGame/Buildable/Factory/SignDigital/Build_StandaloneWidgetSign_Portrait.Build_StandaloneWidgetSign_Portrait_C",
            CLASS_NAME: "Build_StandaloneWidgetSign_Portrait_C",
            RECIPE: "/Game/FactoryGame/Recipes/Buildings/Recipe_StandaloneWidgetSign_Portrait.Recipe_StandaloneWidgetSign_Portrait_C",
            PREFAB_LAYOUT: "/Game/FactoryGame/Interface/UI/InGame/Signs/SignLayouts/BPW_Sign2x3_0.BPW_Sign2x3_0_C"
          }
        },
        PLAYER: {
          TYPE_PATH: "/Game/FactoryGame/Character/Player/Char_Player.Char_Player_C",
          CLASS_NAME: "Char_Player_C"
        },
        PLAYER_STATE: {
          TYPE_PATH: "/Game/FactoryGame/Character/Player/BP_PlayerState.BP_PlayerState_C"
        },
        PORTAL: {
          TYPE_PATH: "/Game/FactoryGame/Buildable/Factory/Portal/Build_Portal.Build_Portal_C",
          CLASS_NAME: "Build_Portal_C"
        },
        PORTAL_SATELLITE: {
          TYPE_PATH: "/Game/FactoryGame/Buildable/Factory/Portal/Build_PortalSatellite.Build_PortalSatellite_C",
          CLASS_NAME: "Build_PortalSatellite_C"
        },
        CREATURE: {
          ELITE_STINGER: {
            TYPE_PATH: "/Game/FactoryGame/Character/Creature/Enemy/Stinger/BigStinger/Char_EliteStinger.Char_EliteStinger_C",
            CLASS_NAME: "Char_EliteStinger_C"
          },
          STINGER: {
            TYPE_PATH: "/Game/FactoryGame/Character/Creature/Enemy/Stinger/Char_Stinger.Char_Stinger_C",
            CLASS_NAME: "Char_Stinger_C"
          },
          CHILD_STINGER: {
            TYPE_PATH: "/Game/FactoryGame/Character/Creature/Enemy/Stinger/SmallStinger/Char_Stinger_Child.Char_Stinger_Child",
            CLASS_NAME: "Char_Stinger_Child"
          },
          CRAB_HATCHER: {
            TYPE_PATH: "/Game/FactoryGame/Character/Creature/Enemy/CrabHatcher/Char_CrabHatcher.Char_CrabHatcher_C",
            CLASS_NAME: "Char_CrabHatcher_C"
          },
          BIG_CRAB_HATCHER: {
            TYPE_PATH: "/Game/FactoryGame/Character/Creature/Enemy/CrabHatcher/Char_BigCrabHatcher.Char_BigCrabHatcher_C",
            CLASS_NAME: "Char_BigCrabHatcher_C"
          },
          FLYING_BABY_CRAB: {
            TYPE_PATH: "/Game/FactoryGame/Character/Creature/Enemy/Crab/BabyCrab/BP_FlyingBabyCrab.BP_FlyingBabyCrab_C",
            CLASS_NAME: "BP_FlyingBabyCrab_C"
          },
          HOG: {
            TYPE_PATH: "/Game/FactoryGame/Character/Creature/Enemy/Hog/Char_Hog.Char_Hog_C",
            CLASS_NAME: "Char_Hog_C"
          },
          ALPHA_HOG: {
            TYPE_PATH: "/Game/FactoryGame/Character/Creature/Enemy/Hog/AlphaHog/Char_AlphaHog.Char_AlphaHog_C",
            CLASS_NAME: "Char_AlphaHog_C"
          },
          CLIFF_HOG: {
            TYPE_PATH: "/Game/FactoryGame/Character/Creature/Enemy/Hog/CliffHog/Char_CliffHog.Char_CliffHog_C",
            CLASS_NAME: "Char_CliffHog_C"
          },
          NUCLEAR_HOG: {
            TYPE_PATH: "/Game/FactoryGame/Character/Creature/Enemy/Hog/NuclearHog/Char_NuclearHog.Char_NuclearHog_C",
            CLASS_NAME: "Char_NuclearHog_C"
          },
          JOHNNY_HOG: {
            TYPE_PATH: "/Game/FactoryGame/Character/Creature/Enemy/Hog/Johnny/Char_Johnny.Char_Johnny_C",
            CLASS_NAME: "Char_Johnny_C"
          },
          SPITTER_ALPHA: {
            TYPE_PATH: "/Game/FactoryGame/Character/Creature/Enemy/Spitter/AlternativeSpitter/Char_Spitter_Alternative.Char_Spitter_Alternative_C",
            CLASS_NAME: "Char_Spitter_Alternative_C"
          },
          SPITTER_DESERT_SMALL: {
            TYPE_PATH: "/Game/FactoryGame/Character/Creature/Enemy/Spitter/SpitterDesert/Char_SpitterDesertSmall.Char_SpitterDesertSmall_C",
            CLASS_NAME: "Char_SpitterDesertSmall_C"
          },
          SPITTER_DESERT_ALPHA: {
            TYPE_PATH: "/Game/FactoryGame/Character/Creature/Enemy/Spitter/SpitterDesert/Char_SpitterDesertAlpha.Char_SpitterDesertAlpha_C",
            CLASS_NAME: "Char_SpitterDesertAlpha_C"
          },
          SPITTER_FOREST_SMALL: {
            TYPE_PATH: "/Game/FactoryGame/Character/Creature/Enemy/Spitter/SpitterForest/Char_SpitterForestSmall.Char_SpitterForestSmall_C",
            CLASS_NAME: "Char_SpitterForestSmall_C"
          },
          SPITTER_FOREST_ALPHA: {
            TYPE_PATH: "/Game/FactoryGame/Character/Creature/Enemy/Spitter/SpitterForest/Char_SpitterForestAlpha.Char_SpitterForestAlpha_C",
            CLASS_NAME: "Char_SpitterForestAlpha_C"
          },
          SPITTER_RED_FOREST_SMALL: {
            TYPE_PATH: "/Game/FactoryGame/Character/Creature/Enemy/Spitter/SpitterForestRed/Char_SpitterForestRedSmall.Char_SpitterForestRedSmall_C",
            CLASS_NAME: "Char_SpitterForestRedSmall_C"
          },
          SPITTER_RED_FOREST_ALPHA: {
            TYPE_PATH: "/Game/FactoryGame/Character/Creature/Enemy/Spitter/SpitterForestRed/Char_SpitterForestRedAlpha.Char_SpitterForestRedAlpha_C",
            CLASS_NAME: "Char_SpitterForestRedAlpha_C"
          },
          SPITTER_AQUATIC_SMALL: {
            TYPE_PATH: "/Game/FactoryGame/Character/Creature/Enemy/Spitter/SpitterAquatic/Char_SpitterAquaticSmall.Char_SpitterAquaticSmall_C",
            CLASS_NAME: "Char_SpitterAquaticSmall_C"
          },
          SPITTER_AQUATIC_ALPHA: {
            TYPE_PATH: "/Game/FactoryGame/Character/Creature/Enemy/Spitter/SpitterAquatic/Char_SpitterAquaticAlpha.Char_SpitterAquaticAlpha_C",
            CLASS_NAME: "Char_SpitterAquaticAlpha_C"
          }
        },
        ANIMAL: {
          LIZARD_DOGGO: {
            TYPE_PATH: "/Game/FactoryGame/Character/Creature/Wildlife/SpaceRabbit/Char_SpaceRabbit.Char_SpaceRabbit_C",
            CLASS_NAME: "Char_SpaceRabbit_C"
          },
          BEETLE: {
            TYPE_PATH: "/Game/FactoryGame/Character/Creature/Wildlife/Beetle/Char_Beetle.Char_Beetle_C",
            CLASS_NAME: "Char_Beetle_C"
          },
          SPACE_GIRAFFE: {
            TYPE_PATH: "/Game/FactoryGame/Character/Creature/Wildlife/SpaceGiraffe/Char_SpaceGiraffe.Char_SpaceGiraffe_C",
            CLASS_NAME: "Char_SpaceGiraffe_C"
          },
          BIRD: {
            TYPE_PATH: "/Game/FactoryGame/Character/Creature/Wildlife/NonFlyingBird/Char_NonFlyingBird.Char_NonFlyingBird_C",
            CLASS_NAME: "Char_NonFlyingBird_C"
          }
        },
        BUILDGUN_BP: {
          TYPE_PATH: "/Game/FactoryGame/Equipment/BuildGun/BP_BuildGun.BP_BuildGun_C",
          CLASS_NAME: "BP_BuildGun_C"
        },
        BUILDGUN: {
          TYPE_PATH: "/Script/FactoryGame.FGBuildGun"
        },
        ELEVATOR: {
          ELEVATOR_CABIN: {
            TYPE_PATH: "/Game/FactoryGame/Buildable/Factory/Elevator/BP_ElevatorCabin.BP_ElevatorCabin_C",
            CLASS_NAME: "BP_ElevatorCabin_C"
          },
          STOP: {
            TYPE_PATH: "/Game/FactoryGame/Buildable/Factory/Elevator/Build_ElevatorFloorStop.Build_ElevatorFloorStop_C",
            CLASS_NAME: "Build_ElevatorFloorStop_C"
          },
          ELEVATOR: {
            TYPE_PATH: "/Game/FactoryGame/Buildable/Factory/Elevator/Build_Elevator.Build_Elevator_C",
            CLASS_NAME: "Build_Elevator_C"
          }
        },
        HYPERTUBES: {
          HYPERTUBE_SUPPORT: {
            TYPE_PATH: "/Game/FactoryGame/Buildable/Factory/PipeHyperSupport/Build_PipeHyperSupport.Build_PipeHyperSupport_C",
            CLASS_NAME: "Build_PipeHyperSupport_C"
          },
          HYPERTUBE_ENTRANCE: {
            TYPE_PATH: "/Game/FactoryGame/Buildable/Factory/PipeHyperStart/Build_PipeHyperStart.Build_PipeHyperStart_C",
            CLASS_NAME: "Build_PipeHyperStart_C",
            RECIPE: "/Game/FactoryGame/Recipe_PipeHyperStart.Recipe_PipeHyperStart_C"
          },
          HYPERTUBE: {
            TYPE_PATH: "/Game/FactoryGame/Buildable/Factory/PipeHyper/Build_PipeHyper.Build_PipeHyper_C",
            CLASS_NAME: "Build_PipeHyper_C"
          },
          TJUNCTION: {
            TYPE_PATH: "/Game/FactoryGame/Buildable/Factory/PipeHyperTJunction/Build_HypertubeTJunction.Build_HypertubeTJunction_C",
            CLASS_NAME: "Build_HypertubeTJunction_C"
          },
          JUNCTION: {
            TYPE_PATH: "/Game/FactoryGame/Buildable/Factory/PipeHyperJunction/Build_HyperTubeJunction.Build_HyperTubeJunction_C",
            CLASS_NAME: "Build_HyperTubeJunction_C"
          }
        },
        SUBSYSTEMS_AND_MANAGERS: {
          WORLD_SETTINGS: {
            TYPE_PATH: "/Script/FactoryGame.FGWorldSettings"
          },
          LIGHTWEIGHT_BUILDABLE_SUBSYSTEM: {
            TYPE_PATH: "/Script/FactoryGame.FGLightweightBuildableSubsystem"
          },
          BUILDABLE_SUBSYSTEM: {
            TYPE_PATH: "/Game/FactoryGame/-Shared/Blueprint/BP_BuildableSubsystem.BP_BuildableSubsystem_C"
          },
          FOLIAGE_REMOVAL_SUBSYSTEM: {
            TYPE_PATH: "/Script/FactoryGame.FGFoliageRemovalSubsystem"
          },
          MAP_MANAGER: {
            TYPE_PATH: "/Script/FactoryGame.FGMapManager"
          },
          RECIPE_MANAGER: {
            INSTANCE_NAME: "Persistent_Level:PersistentLevel.recipeManager",
            TYPE_PATH: "/Script/FactoryGame.FGRecipeManager"
          },
          UNLOCK_SUBSYSTEM: {
            INSTANCE_NAME: "Persistent_Level:PersistentLevel.unlockSubsystem",
            TYPE_PATH: "/Game/FactoryGame/Unlocks/BP_UnlockSubsystem.BP_UnlockSubsystem_C"
          },
          RESEARCH_MANAGER: {
            INSTANCE_NAME: "Persistent_Level:PersistentLevel.ResearchManager",
            TYPE_PATH: "/Game/FactoryGame/Recipes/Research/BP_ResearchManager.BP_ResearchManager_C"
          },
          SCHEMATIC_MANAGER: {
            TYPE_PATH: "/Game/FactoryGame/Schematics/Progression/BP_SchematicManager.BP_SchematicManager_C"
          },
          STATISTICS_SUBSYSTEM: {
            TYPE_PATH: "/Script/FactoryGame.FGStatisticsSubsystem"
          },
          RESOURCE_SINK_SUBSYSTEM: {
            TYPE_PATH: "/Script/FactoryGame.FGResourceSinkSubsystem"
          },
          GAME_RULES_SUBSYSTEM: {
            TYPE_PATH: "/Script/FactoryGame.FGGameRulesSubsystem"
          }
        }
      },
      COMPONENTS: {
        HEALTH_COMPONENT: {
          TYPE_PATH: "/Script/FactoryGame.FGHealthComponent"
        },
        INVENTORY_COMPONENT: {
          TYPE_PATH: "/Script/FactoryGame.FGInventoryComponent"
        },
        POWER_CONNECTION_COMPONENT: {
          TYPE_PATH: "/Script/FactoryGame.FGPowerConnectionComponent"
        },
        POWER_INFO_COMPONENT: {
          TYPE_PATH: "/Script/FactoryGame.FGPowerInfoComponent"
        },
        POWER_CIRCUIT: {
          TYPE_PATH: "/Script/FactoryGame.FGPowerCircuit"
        },
        RAILWAY_CONNECTION_COMPONENT: {
          TYPE_PATH: "/Script/FactoryGame.FGRailroadTrackConnectionComponent"
        },
        FACTORY_CONNECTION_COMPONENT: {
          TYPE_PATH: "/Script/FactoryGame.FGFactoryConnectionComponent",
          ENUM_BASE: "EFactoryConnectionDirection",
          ENUM_INPUT: "EFactoryConnectionDirection::FCD_INPUT",
          ENUM_OUTPUT: "EFactoryConnectionDirection::FCD_OUTPUT"
        },
        HYPERTUBE_CONNECTION_COMPONENT: {
          TYPE_PATH: "/Script/FactoryGame.FGPipeConnectionComponentHyper"
        },
        WORKBENCH_COMPONENT: {
          TYPE_PATH: "/Game/FactoryGame/Buildable/-Shared/WorkBench/BP_WorkBenchComponent.BP_WorkBenchComponent_C"
        },
        AUTOMATED_WORKBENCH: {
          TYPE_PATH: "/Script/FactoryGame.FGBuildableAutomatedWorkBench"
        },
        WORKSHOP_COMPONENT: {
          TYPE_PATH: "/Game/FactoryGame/Buildable/-Shared/WorkBench/BP_WorkshopComponent.BP_WorkshopComponent_C"
        }
      },
      PATTERNS: {
        FULL_FACTORY_ZONE: {
          TYPE_PATH: "/Game/FactoryGame/Buildable/-Shared/Customization/Patterns/Zones/PatternDesc_ZoneFull.PatternDesc_ZoneFull_C"
        },
        ARROW_LEFT: {
          TYPE_PATH: "/Game/FactoryGame/Buildable/-Shared/Customization/Patterns/Arrows/PatternDesc_ArrowLeft.PatternDesc_ArrowLeft_C"
        },
        ARROW_STRAIGHT: {
          TYPE_PATH: "/Game/FactoryGame/Buildable/-Shared/Customization/Patterns/Arrows/PatternDesc_ArrowStraight.PatternDesc_ArrowStraight_C"
        },
        NO_ARROW_RIGHT: {
          TYPE_PATH: "/Game/FactoryGame/Buildable/-Shared/Customization/Patterns/Arrows/PatternDesc_NO_ArrowRight.PatternDesc_NO_ArrowRight_C"
        }
      },
      EMOTES: {
        CLAP: "/Game/FactoryGame/Emotes/Emote_Clap.Emote_Clap_C",
        BUILDGUN_SPIN: "/Game/FactoryGame/Emotes/Emote_BuildGunSpin.Emote_BuildGunSpin_C",
        FACEPALM: "/Game/FactoryGame/Emotes/Emote_FacePalm.Emote_FacePalm_C",
        ROCK: "/Game/FactoryGame/Emotes/Emote_Rock.Emote_Rock_C",
        PAPER: "/Game/FactoryGame/Emotes/Emote_Paper.Emote_Paper_C",
        SCISSORS: "/Game/FactoryGame/Emotes/Emote_Scissors.Emote_Scissors_C",
        POINT: "/Game/FactoryGame/Emotes/Emote_Point.Emote_Point_C",
        WAVE: "/Game/FactoryGame/Emotes/Emote_Wave.Emote_Wave_C",
        HEART: "/Game/FactoryGame/Emotes/Emote_Heart.Emote_Heart_C",
        FINGERGUNS: "/Game/FactoryGame/Emotes/Emote_Fingerguns.Emote_Fingerguns_C"
      },
      TAPES: {
        ABSOLUTE_FICSIT: {
          DISPLAY_NAME: "Absolute Ficsit",
          PATH_NAME: "/Game/FactoryGame/Resource/Tape/AbsoluteFicsit/Tape_AbsoluteFicsit.Tape_AbsoluteFicsit_C"
        },
        WORST_OF_GOAT_SIMULATOR: {
          DISPLAY_NAME: "Worst of Goat Simulator",
          PATH_NAME: "/Game/FactoryGame/Resource/Tape/Goat/Tape_WorstOfGoat.Tape_WorstOfGoat_C"
        },
        JOEL_SYNTHOLM: {
          DISPLAY_NAME: "Joel Syntholm",
          PATH_NAME: "/Game/FactoryGame/Resource/Tape/JoelSyntholm/Tape_JoelSyntholm.Tape_JoelSyntholm_C"
        },
        LE_MICHAEL: {
          DISPLAY_NAME: "Le Michael",
          PATH_NAME: "/Game/FactoryGame/Resource/Tape/LeMichael/Tape_LeMichael.Tape_LeMichael_C"
        },
        SANCTUM: {
          DISPLAY_NAME: "Sanctum",
          PATH_NAME: "/Game/FactoryGame/Resource/Tape/Sanctum/Tape_Sanctum.Tape_Sanctum_C"
        },
        SANCTUM_2: {
          DISPLAY_NAME: "Sanctum 2",
          PATH_NAME: "/Game/FactoryGame/Resource/Tape/Sanctum2/Tape_Sanctum2.Tape_Sanctum2_C"
        },
        SONGS_OF_CONQUEST: {
          DISPLAY_NAME: "Songs of Conquest",
          PATH_NAME: "/Game/FactoryGame/Resource/Tape/SongsOfConquest/Tape_SongsOfConquest.Tape_SongsOfConquest_C"
        },
        DEEP_ROCK_GALACTIC: {
          DISPLAY_NAME: "Deep Rock Galactic",
          PATH_NAME: "/Game/FactoryGame/Resource/Tape/DeepRockGalactic/Tape_DeepRockGalactic.Tape_DeepRockGalactic_C"
        },
        HUNTDOWN: {
          DISPLAY_NAME: "Huntdown",
          PATH_NAME: "/Game/FactoryGame/Resource/Tape/Huntdown/Tape_Huntdown.Tape_Huntdown_C"
        }
      },
      SKINS: {
        FICSMAS_STANDARD: {
          DISPLAY_NAME: "Ficsmas Standard",
          PATH_NAME: "/Game/FactoryGame/Buildable/-Shared/Customization/Skins/Recipe_SkinFicsmas_Default.Recipe_SkinFicsmas_Default_C"
        },
        FICSMAS_PREMIUM: {
          DISPLAY_NAME: "Ficsmas Premium",
          PATH_NAME: "/Game/FactoryGame/Buildable/-Shared/Customization/Skins/Recipe_SkinFicsmas_Premium.Recipe_SkinFicsmas_Premium_C"
        }
      },
      AREAS: {
        GRASS_FIELDS: [
          "/Game/FactoryGame/Interface/UI/Minimap/MapAreaPersistenLevel/Area_GrassFields_1.Area_GrassFields_1_C",
          "/Game/FactoryGame/Interface/UI/Minimap/MapAreaPersistenLevel/Area_GrassFields_2.Area_GrassFields_2_C",
          "/Game/FactoryGame/Interface/UI/Minimap/MapAreaPersistenLevel/Area_GrassFields_3.Area_GrassFields_3_C"
        ],
        EASTERN_DUNE_FOREST: [
          "FactoryGame/Content/FactoryGame/Interface/UI/Minimap/MapAreaPersistenLevel/Area_EasternDuneForest_1.Area_EasternDuneForest_1_C"
        ],
        WESTERN_DUNE_FOREST: [
          "/Game/FactoryGame/Interface/UI/Minimap/MapAreaPersistenLevel/Area_WesternDuneForest_1.Area_WesternDuneForest_1_C",
          "/Game/FactoryGame/Interface/UI/Minimap/MapAreaPersistenLevel/Area_WesternDuneForest_2.Area_WesternDuneForest_2_C"
        ],
        NO_MANS_LAND: [
          "/Game/FactoryGame/Interface/UI/Minimap/MapAreaPersistenLevel/Area_NoMansLand_1.Area_NoMansLand_1_C"
        ],
        CRATER: [
          "/Game/FactoryGame/Interface/UI/Minimap/MapAreaPersistenLevel/Area_crater_1.Area_crater_1_C",
          "/Game/FactoryGame/Interface/UI/Minimap/MapAreaPersistenLevel/Area_crater_2.Area_crater_2_C"
        ],
        SAVANNA: [
          "/Game/FactoryGame/Interface/UI/Minimap/MapAreaPersistenLevel/Area_Savanna_1.Area_Savanna_1_C",
          "/Game/FactoryGame/Interface/UI/Minimap/MapAreaPersistenLevel/Area_Savanna_2.Area_Savanna_2_C"
        ],
        RED_JUNGLE: [
          "/Game/FactoryGame/Interface/UI/Minimap/MapAreaPersistenLevel/Area_RedJungle_1.Area_RedJungle_1_C",
          "/Game/FactoryGame/Interface/UI/Minimap/MapAreaPersistenLevel/Area_RedJungle_2.Area_RedJungle_2_C"
        ],
        ROcKY_DESERT: [
          "/Game/FactoryGame/Interface/UI/Minimap/MapAreaPersistenLevel/Area_RockyDesert_1.Area_RockyDesert_1_C",
          "/Game/FactoryGame/Interface/UI/Minimap/MapAreaPersistenLevel/Area_RockyDesert_2.Area_RockyDesert_2_C"
        ],
        DUNE_DESERT: [
          "FactoryGame/Content/FactoryGame/Interface/UI/Minimap/MapAreaPersistenLevel/Area_DuneDesert_1.Area_DuneDesert_1_C",
          "FactoryGame/Content/FactoryGame/Interface/UI/Minimap/MapAreaPersistenLevel/Area_DuneDesert_2.Area_DuneDesert_2_C"
        ],
        NORTHERN_FOREST: [
          "/Game/FactoryGame/Interface/UI/Minimap/MapAreaPersistenLevel/Area_NorthernForest_1.Area_NorthernForest_1_C",
          "/Game/FactoryGame/Interface/UI/Minimap/MapAreaPersistenLevel/Area_NorthernForest_2.Area_NorthernForest_2_C"
        ],
        SOUTHERN_FOREST: [
          "/Game/FactoryGame/Interface/UI/Minimap/MapAreaPersistenLevel/Area_SouthernForest_1.Area_SouthernForest_1_C",
          "/Game/FactoryGame/Interface/UI/Minimap/MapAreaPersistenLevel/Area_SouthernForest_2.Area_SouthernForest_2_C"
        ],
        RED_BAMBOO: [
          "/Game/FactoryGame/Interface/UI/Minimap/MapAreaPersistenLevel/Area_RedBambooFields_1.Area_RedBambooFields_1_C",
          "/Game/FactoryGame/Interface/UI/Minimap/MapAreaPersistenLevel/Area_RedBambooFields_2.Area_RedBambooFields_2_C"
        ],
        TITAN_FOREST: [
          "/Game/FactoryGame/Interface/UI/Minimap/MapAreaPersistenLevel/Area_TitanForest_1.Area_TitanForest_1_C",
          "/Game/FactoryGame/Interface/UI/Minimap/MapAreaPersistenLevel/Area_TitanForest_2.Area_TitanForest_2_C"
        ],
        LAKE_FOREST: [
          "/Game/FactoryGame/Interface/UI/Minimap/MapAreaPersistenLevel/Area_LakeForest_1.Area_LakeForest_1_C",
          "/Game/FactoryGame/Interface/UI/Minimap/MapAreaPersistenLevel/Area_LakeForest_2.Area_LakeForest_2_C"
        ],
        DESERT_CANYON: [
          "/Game/FactoryGame/Interface/UI/Minimap/MapAreaPersistenLevel/Area_DesertCanyons_1.Area_DesertCanyons_1_C",
          "/Game/FactoryGame/Interface/UI/Minimap/MapAreaPersistenLevel/Area_DesertCanyons_2.Area_DesertCanyons_2_C"
        ],
        MAZE_CANYONS: [
          "/Game/FactoryGame/Interface/UI/Minimap/MapAreaPersistenLevel/Area_MazeCanyons_1.Area_MazeCanyons_1_C",
          "/Game/FactoryGame/Interface/UI/Minimap/MapAreaPersistenLevel/Area_MazeCanyons_2.Area_MazeCanyons_2_C"
        ],
        SPIRE_COAST: [
          "/Game/FactoryGame/Interface/UI/Minimap/MapAreaPersistenLevel/Area_SpireCoast.Area_SpireCoast_C"
        ],
        SWAMP: [
          "/Game/FactoryGame/Interface/UI/Minimap/MapAreaPersistenLevel/Area_Swamp_1.Area_Swamp_1_C",
          "/Game/FactoryGame/Interface/UI/Minimap/MapAreaPersistenLevel/Area_Swamp_2.Area_Swamp_2_C"
        ],
        ABYSS_CLIFFS: [
          "/Game/FactoryGame/Interface/UI/Minimap/MapAreaPersistenLevel/Area_AbyssCliffs_1.Area_AbyssCliffs_1_C"
        ]
      }
    };
  }
});

// node_modules/@etothepii/satisfactory-file-parser/build/parser/satisfactory/save/factory-game-custom-version.js
var require_factory_game_custom_version = __commonJS({
  "node_modules/@etothepii/satisfactory-file-parser/build/parser/satisfactory/save/factory-game-custom-version.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.FactoryGameCustomVersion = void 0;
    var FactoryGameCustomVersion;
    (function(FactoryGameCustomVersion2) {
      FactoryGameCustomVersion2[FactoryGameCustomVersion2["BeforeCustomVersionWasAdded"] = 0] = "BeforeCustomVersionWasAdded";
      FactoryGameCustomVersion2[FactoryGameCustomVersion2["ItemPickupGotInventoryStack"] = 1] = "ItemPickupGotInventoryStack";
      FactoryGameCustomVersion2[FactoryGameCustomVersion2["InventoryItemGotPersistantSeralization"] = 2] = "InventoryItemGotPersistantSeralization";
      FactoryGameCustomVersion2[FactoryGameCustomVersion2["MovedPreviewDistanceToDescriptor"] = 3] = "MovedPreviewDistanceToDescriptor";
      FactoryGameCustomVersion2[FactoryGameCustomVersion2["MovedPreviewDistanceToItemView"] = 4] = "MovedPreviewDistanceToItemView";
      FactoryGameCustomVersion2[FactoryGameCustomVersion2["MovedBuildCategory"] = 5] = "MovedBuildCategory";
      FactoryGameCustomVersion2[FactoryGameCustomVersion2["RenamedTechOnionRingIndexToTechTier"] = 6] = "RenamedTechOnionRingIndexToTechTier";
      FactoryGameCustomVersion2[FactoryGameCustomVersion2["RemovedRandomizedSchematicCosts"] = 7] = "RemovedRandomizedSchematicCosts";
      FactoryGameCustomVersion2[FactoryGameCustomVersion2["RenamedArmsAnimClass"] = 8] = "RenamedArmsAnimClass";
      FactoryGameCustomVersion2[FactoryGameCustomVersion2["ChangedItemViewFocus"] = 9] = "ChangedItemViewFocus";
      FactoryGameCustomVersion2[FactoryGameCustomVersion2["AddedLargeIcons"] = 10] = "AddedLargeIcons";
      FactoryGameCustomVersion2[FactoryGameCustomVersion2["CookResearchRecipes"] = 11] = "CookResearchRecipes";
      FactoryGameCustomVersion2[FactoryGameCustomVersion2["ChangedFuelClassesStorage"] = 12] = "ChangedFuelClassesStorage";
      FactoryGameCustomVersion2[FactoryGameCustomVersion2["RefactoredUnlockSystem"] = 13] = "RefactoredUnlockSystem";
      FactoryGameCustomVersion2[FactoryGameCustomVersion2["RefactoredSchematicCategoryType"] = 14] = "RefactoredSchematicCategoryType";
      FactoryGameCustomVersion2[FactoryGameCustomVersion2["RenamedPostProcessMembersOfHeightFog"] = 15] = "RenamedPostProcessMembersOfHeightFog";
      FactoryGameCustomVersion2[FactoryGameCustomVersion2["MisplacedVersion"] = 16] = "MisplacedVersion";
      FactoryGameCustomVersion2[FactoryGameCustomVersion2["RenamedSchematicShipTravelTime"] = 17] = "RenamedSchematicShipTravelTime";
      FactoryGameCustomVersion2[FactoryGameCustomVersion2["RefactorSchematicDependencies"] = 18] = "RefactorSchematicDependencies";
      FactoryGameCustomVersion2[FactoryGameCustomVersion2["RefactorUnlockScannableResources"] = 19] = "RefactorUnlockScannableResources";
      FactoryGameCustomVersion2[FactoryGameCustomVersion2["RefactorDialogueData"] = 20] = "RefactorDialogueData";
      FactoryGameCustomVersion2[FactoryGameCustomVersion2["RefactorDescriptors"] = 21] = "RefactorDescriptors";
      FactoryGameCustomVersion2[FactoryGameCustomVersion2["CachedSaveActors"] = 22] = "CachedSaveActors";
      FactoryGameCustomVersion2[FactoryGameCustomVersion2["RemovedCachedSaveActors"] = 23] = "RemovedCachedSaveActors";
      FactoryGameCustomVersion2[FactoryGameCustomVersion2["ExponentialHeightFogAttributesRenamed"] = 24] = "ExponentialHeightFogAttributesRenamed";
      FactoryGameCustomVersion2[FactoryGameCustomVersion2["CyclicCurveDeprecated"] = 25] = "CyclicCurveDeprecated";
      FactoryGameCustomVersion2[FactoryGameCustomVersion2["MigratedUserSettingsToManagerClass"] = 26] = "MigratedUserSettingsToManagerClass";
      FactoryGameCustomVersion2[FactoryGameCustomVersion2["AlwaysSerializeRailroadTrackPositions"] = 27] = "AlwaysSerializeRailroadTrackPositions";
      FactoryGameCustomVersion2[FactoryGameCustomVersion2["MisplacedVersion2"] = 28] = "MisplacedVersion2";
      FactoryGameCustomVersion2[FactoryGameCustomVersion2["VersionPlusOne"] = 29] = "VersionPlusOne";
      FactoryGameCustomVersion2[FactoryGameCustomVersion2["LatestVersion"] = 28] = "LatestVersion";
    })(FactoryGameCustomVersion || (exports2.FactoryGameCustomVersion = FactoryGameCustomVersion = {}));
  }
});

// node_modules/@etothepii/satisfactory-file-parser/build/parser/satisfactory/save/save.types.js
var require_save_types = __commonJS({
  "node_modules/@etothepii/satisfactory-file-parser/build/parser/satisfactory/save/save.types.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
  }
});

// node_modules/@etothepii/satisfactory-file-parser/build/parser/satisfactory/types/property/generic/containers/ArrayPropertySpecificTypes.js
var require_ArrayPropertySpecificTypes = __commonJS({
  "node_modules/@etothepii/satisfactory-file-parser/build/parser/satisfactory/types/property/generic/containers/ArrayPropertySpecificTypes.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.isTextArrayProperty = exports2.isStructArrayPRoperty = exports2.isStrArrayProperty = exports2.isSoftObjectArrayProperty = exports2.isInterfaceArrayProperty = exports2.isObjectArrayProperty = exports2.isIntArrayProperty = exports2.isFloatArrayProperty = exports2.isEnumArrayProperty = exports2.isDoubleArrayProperty = exports2.isByteArrayProperty = exports2.isInt64ArrayProperty = exports2.isBoolArrayProperty = void 0;
    var ArrayProperty_1 = require_ArrayProperty();
    function createArrayPropertyGuardFor(typeName) {
      return (property) => {
        return (0, ArrayProperty_1.isArrayProperty)(property) && property.propertyTagType?.children[0]?.name === typeName;
      };
    }
    exports2.isBoolArrayProperty = createArrayPropertyGuardFor("BoolProperty");
    exports2.isInt64ArrayProperty = createArrayPropertyGuardFor("Int64Property");
    exports2.isByteArrayProperty = createArrayPropertyGuardFor("ByteProperty");
    exports2.isDoubleArrayProperty = createArrayPropertyGuardFor("DoubleProperty");
    exports2.isEnumArrayProperty = createArrayPropertyGuardFor("EnumProperty");
    exports2.isFloatArrayProperty = createArrayPropertyGuardFor("FloatProperty");
    exports2.isIntArrayProperty = createArrayPropertyGuardFor("IntProperty");
    exports2.isObjectArrayProperty = createArrayPropertyGuardFor("ObjectProperty");
    exports2.isInterfaceArrayProperty = createArrayPropertyGuardFor("InterfaceProperty");
    exports2.isSoftObjectArrayProperty = createArrayPropertyGuardFor("SoftObjectProperty");
    exports2.isStrArrayProperty = createArrayPropertyGuardFor("StrProperty");
    exports2.isStructArrayPRoperty = createArrayPropertyGuardFor("StructProperty");
    exports2.isTextArrayProperty = createArrayPropertyGuardFor("TextProperty");
  }
});

// node_modules/@etothepii/satisfactory-file-parser/build/parser/satisfactory/types/property/generic/containers/SetPropertySpecificTypes.js
var require_SetPropertySpecificTypes = __commonJS({
  "node_modules/@etothepii/satisfactory-file-parser/build/parser/satisfactory/types/property/generic/containers/SetPropertySpecificTypes.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.isStructSetProperty = exports2.isNameSetProperty = exports2.isStrSetProperty = exports2.isObjectSetProperty = exports2.isIntSetProperty = exports2.isUint32SetProperty = void 0;
    var SetProperty_1 = require_SetProperty();
    function createSetPropertyGuardFor(typeName) {
      return (property) => {
        return (0, SetProperty_1.isSetProperty)(property) && property.propertyTagType?.children[0]?.name === typeName;
      };
    }
    exports2.isUint32SetProperty = createSetPropertyGuardFor("Uint32Property");
    exports2.isIntSetProperty = createSetPropertyGuardFor("IntProperty");
    exports2.isObjectSetProperty = createSetPropertyGuardFor("ObjectProperty");
    exports2.isStrSetProperty = createSetPropertyGuardFor("StrProperty");
    exports2.isNameSetProperty = createSetPropertyGuardFor("NameProperty");
    exports2.isStructSetProperty = createSetPropertyGuardFor("StructProperty");
  }
});

// node_modules/@etothepii/satisfactory-file-parser/build/parser/stream/reworked/readable-stream-parser.js
var require_readable_stream_parser = __commonJS({
  "node_modules/@etothepii/satisfactory-file-parser/build/parser/stream/reworked/readable-stream-parser.js"(exports2) {
    "use strict";
    var _a;
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.ReadableStreamParser = void 0;
    var hierarchical_version_context_1 = require_hierarchical_version_context();
    var parser_error_1 = require_parser_error();
    var data_blob_1 = require_data_blob();
    var level_to_destroyed_actors_map_1 = require_level_to_destroyed_actors_map();
    var object_references_list_1 = require_object_references_list();
    var satisfactory_save_1 = require_satisfactory_save();
    var satisfactory_save_header_1 = require_satisfactory_save_header();
    var save_custom_version_1 = require_save_custom_version();
    var save_reader_1 = require_save_reader();
    var toc_blob_1 = require_toc_blob();
    var ObjectReference_1 = require_ObjectReference();
    var SaveBodyValidation_1 = require_SaveBodyValidation();
    var FSaveObjectVersionData_1 = require_FSaveObjectVersionData();
    var streamWeb = (() => {
      try {
        return require("stream/web");
      } catch {
        try {
          return require("web-streams-polyfill");
        } catch {
          return {
            ReadableStream: globalThis.ReadableStream,
            QueuingStrategy: globalThis.QueuingStrategy,
            ReadableStreamDefaultController: globalThis.ReadableStreamDefaultController
          };
        }
      }
    })();
    var DEFAULT_BYTE_HIGHWATERMARK = 1024 * 1024 * 200;
    var createStringLengthQueuingStrategy = (highWaterMark = DEFAULT_BYTE_HIGHWATERMARK / 4) => ({
      highWaterMark,
      size: (chunk) => {
        if (chunk === void 0) {
          return 0;
        }
        return chunk.length;
      }
    });
    var SimpleWaitForConsumerLock = class {
      constructor() {
        this.locked = false;
        this.unlockWasCalledInTheMeantime = false;
        this.executionFn = void 0;
      }
      lock(executionFn) {
        this.executionFn = executionFn;
        this.locked = true;
        if (this.unlockWasCalledInTheMeantime) {
          this.unlock();
        }
      }
      unlock() {
        this.locked = false;
        if (this.executionFn) {
          this.executionFn();
          this.executionFn = void 0;
        } else {
          this.unlockWasCalledInTheMeantime = true;
        }
      }
    };
    var ReadableStreamParser = class {
      static async ReadWriteLevels(write, reader, mapName, buildVersion) {
        const batchingSizeOfObjects = 1e3;
        const thresholdOfWrittenObjectsUntilWaitingForConsumerAgain = 3 * batchingSizeOfObjects;
        const levelCount = reader.readInt32();
        reader.onProgressCallback(reader.getBufferProgress(), `reading pack of ${levelCount + 1} levels.`);
        let writtenTotalObjectsSinceConsumerSync = 0;
        let collectables = [];
        let destroyedActorsMap = {};
        for (let j = 0; j <= levelCount; j++) {
          let levelName = j === levelCount ? "" + mapName : reader.readString();
          const level = {
            name: levelName,
            objects: [],
            collectables: [],
            writesDestroyedActorsInTOCBlob: false
          };
          const isPersistentLevel = levelName === mapName;
          if (j % 500 === 0) {
            reader.onProgressCallback(reader.getBufferProgress(), `reading level [${j + 1}/${levelCount + 1}] ${levelName}`);
          }
          await write(`${j > 0 ? ", " : ""}"${levelName}": {"name": "${levelName}",`, false);
          const tocBlobMarker = toc_blob_1.TOCBlob.SkipOver(reader);
          const dataBlobMarker = data_blob_1.DataBlob.SkipOver(reader);
          if (!isPersistentLevel) {
            if (reader.context.saveVersion.header >= save_custom_version_1.SaveCustomVersion.SerializePerStreamableLevelTOCVersion) {
              level.saveCustomVersion = reader.readInt32();
              await write(`"saveCustomVersion": ${level.saveCustomVersion},`, false);
            }
          }
          if (isPersistentLevel) {
            const destroyedActorsMap2 = level_to_destroyed_actors_map_1.LevelToDestroyedActorsMap.read(reader);
            await write(`"destroyedActorsMap": ${JSON.stringify(destroyedActorsMap2)},`, false);
          } else {
            level.collectables = object_references_list_1.ObjectReferencesList.ReadList(reader);
            if (reader.context.saveVersion.header >= save_custom_version_1.SaveCustomVersion.SerializeDataPackageVersionAndCustomVersions) {
              const shouldSerializePerObjectVersionData = reader.readInt32() >= 1;
              if (shouldSerializePerObjectVersionData) {
                level.objectVersionData = FSaveObjectVersionData_1.FSaveObjectVersionData.read(reader);
                await write(`"objectVersionData": ${JSON.stringify(level.objectVersionData)},`, false);
              }
            }
          }
          await write(`"collectables": [${level.collectables.map((obj) => JSON.stringify(obj)).join(", ")}],`, false);
          hierarchical_version_context_1.HierarchyVersion.SetOnLevel(reader.context.saveVersion, level.saveCustomVersion);
          hierarchical_version_context_1.HierarchyVersion.SetOnLevel(reader.context.packageFileVersionUE5, level.objectVersionData?.packageFileVersion.ue5Version);
          const endOfLevelPosition = reader.getBufferPosition();
          await write(`"objects": [`, false);
          reader.jumpTo(tocBlobMarker.position);
          let countObjectHeaders = reader.readInt32();
          let totalReadObjectsInLevel = 0;
          let writtenObjectsInLevel = 0;
          let afterHeadersOfBatch = reader.getBufferPosition();
          let afterObjectsOfBatch = -1;
          do {
            reader.jumpTo(afterHeadersOfBatch);
            const objectCountToRead = Math.min(countObjectHeaders - totalReadObjectsInLevel, batchingSizeOfObjects);
            const objects = toc_blob_1.TOCBlob.ReadNObjectHeaders(reader, objectCountToRead);
            afterHeadersOfBatch = reader.getBufferPosition();
            if (countObjectHeaders === totalReadObjectsInLevel + objects.length) {
              let remainingSize = tocBlobMarker.length - (reader.getBufferPosition() - tocBlobMarker.position);
              if (remainingSize > 0) {
                if (isPersistentLevel) {
                  destroyedActorsMap = level_to_destroyed_actors_map_1.LevelToDestroyedActorsMap.read(reader);
                } else {
                  collectables = object_references_list_1.ObjectReferencesList.ReadList(reader);
                }
                level.writesDestroyedActorsInTOCBlob = true;
              }
            }
            if (totalReadObjectsInLevel === 0) {
              reader.jumpTo(dataBlobMarker.position);
              const posBeforeContents = reader.getBufferPosition();
              const countEntities = reader.readInt32();
              afterObjectsOfBatch = reader.getBufferPosition();
            } else {
              reader.jumpTo(afterObjectsOfBatch);
            }
            data_blob_1.DataBlob.ReadNObjectContents(reader, objectCountToRead, objects, 0);
            afterObjectsOfBatch = reader.getBufferPosition();
            totalReadObjectsInLevel += objectCountToRead;
            if (countObjectHeaders > 1e4 && totalReadObjectsInLevel % 1e4 === 0) {
              reader.onProgressCallback(reader.getBufferProgress(), `read object count [${totalReadObjectsInLevel + 1}/${countObjectHeaders + 1}] in level ${levelName}`);
            }
            let shouldWait = false;
            if (writtenTotalObjectsSinceConsumerSync >= thresholdOfWrittenObjectsUntilWaitingForConsumerAgain) {
              shouldWait = true;
              writtenTotalObjectsSinceConsumerSync = 0;
            }
            await write(`${writtenObjectsInLevel > 0 ? ", " : ""}${objects.filter(Boolean).map((obj) => JSON.stringify(obj)).join(", ")}`, shouldWait);
            writtenTotalObjectsSinceConsumerSync += objectCountToRead;
            writtenObjectsInLevel += objectCountToRead;
          } while (totalReadObjectsInLevel < countObjectHeaders);
          await write("], ", false);
          await write(`"writesDestroyedActorsInTOCBlob": ${JSON.stringify(level.writesDestroyedActorsInTOCBlob)}`, false);
          reader.jumpTo(endOfLevelPosition);
          await write("}", false);
        }
      }
    };
    exports2.ReadableStreamParser = ReadableStreamParser;
    _a = ReadableStreamParser;
    ReadableStreamParser.CreateReadableStreamForParsingSave = (onStart, onCancel, onPullRequest, highWaterMark = DEFAULT_BYTE_HIGHWATERMARK / 4) => {
      let ourController = null;
      const stream = new streamWeb.ReadableStream({
        start: (controller) => {
          ourController = controller;
          onStart(ourController);
        },
        pull: (controller) => {
          onPullRequest(ourController.desiredSize ?? 1);
        },
        cancel: (reason) => {
          console.warn("parsing stream was canceled!", reason);
          if (ourController !== null) {
            ourController.close();
          }
          onCancel(reason);
        }
      }, createStringLengthQueuingStrategy(highWaterMark));
      const finish = () => {
        if (ourController !== null) {
          ourController?.close();
        }
      };
      return { stream, controller: ourController, finish };
    };
    ReadableStreamParser.CreateReadableStreamFromSaveToJson = (name2, bytes, options) => {
      const waitForConsumerLock = new SimpleWaitForConsumerLock();
      const waitForConsumer = async () => {
        return new Promise((resolve, reject) => {
          waitForConsumerLock.lock(resolve);
        });
      };
      const { stream, controller, finish } = _a.CreateReadableStreamForParsingSave((controller2) => {
      }, (reason) => {
      }, (desiredSize) => {
        waitForConsumerLock.unlock();
      });
      const write = async (value, waitForConsumerToBeReady = true) => {
        if (waitForConsumerToBeReady) {
          await waitForConsumer();
        }
        controller.enqueue(value);
      };
      const startStreaming = async () => {
        const reader = new save_reader_1.SaveReader(bytes, options?.onProgress);
        const header = satisfactory_save_header_1.SatisfactorySaveHeader.Parse(reader);
        const save = new satisfactory_save_1.SatisfactorySave(name2, header);
        const roughSaveVersion = save_reader_1.SaveReader.GetApproximateSaveVersion(header.saveVersion);
        if (roughSaveVersion === "<U6") {
          throw new parser_error_1.UnsupportedVersionError("Game Version < U6 is not supported in the parser. Please save the file in a newer game version.");
        }
        const inflateResult = reader.inflateChunks();
        save.compressionInfo = inflateResult.compressionInfo;
        if (options?.onDecompressedSaveBody !== void 0) {
          options.onDecompressedSaveBody(reader.getBuffer());
        }
        if (reader.context.saveVersion.header >= save_custom_version_1.SaveCustomVersion.UnrealEngine5) {
          reader.readInt32();
        }
        let saveObjectVersionData = save.objectVersionData;
        if (reader.context.saveVersion.header >= save_custom_version_1.SaveCustomVersion.SerializeDataPackageVersionAndCustomVersions) {
          saveObjectVersionData = FSaveObjectVersionData_1.FSaveObjectVersionData.read(reader);
          reader.context.packageFileVersionUE5 = hierarchical_version_context_1.HierarchyVersion.CreateOnHeader(saveObjectVersionData.packageFileVersion.ue5Version);
        }
        let saveBodyValidation = save.saveBodyValidation;
        if (reader.context.saveVersion.header >= save_custom_version_1.SaveCustomVersion.IntroducedWorldPartition) {
          saveBodyValidation = SaveBodyValidation_1.SaveBodyValidation.Parse(reader);
        }
        await _a.WriteHeaderAndFieldsBeforeLevel(write, name2, inflateResult.compressionInfo, header, saveBodyValidation, saveObjectVersionData);
        await _a.ReadWriteLevels(write, reader, save.header.mapName, save.header.buildVersion);
        await write(`}`, false);
        if (reader.getBufferPosition() < reader.getBufferLength()) {
          const countUnresolvedWorldSaveData = reader.readInt32();
          if (countUnresolvedWorldSaveData) {
            save.unresolvedWorldSaveData = [];
            for (let i = 0; i < countUnresolvedWorldSaveData; i++) {
              save.unresolvedWorldSaveData.push(ObjectReference_1.ObjectReference.read(reader));
            }
            await write(`, "unresolvedWorldSaveData": ${JSON.stringify(save.unresolvedWorldSaveData)} `, false);
          }
        }
        if (options?.onProgress !== void 0) {
          options.onProgress(1, "finished parsing.");
        }
        await write(`}`, true);
        finish();
      };
      return { stream, startStreaming };
    };
    ReadableStreamParser.WriteHeaderAndFieldsBeforeLevel = async (write, name2, compressionInfo, header, saveBodyValidation, saveObjectVersionData) => {
      const compressionInfoEntry = `"compressionInfo": ${JSON.stringify(compressionInfo)}`;
      const saveBodyValidationEntry = saveBodyValidation !== void 0 ? `, "saveBodyValidation": ${JSON.stringify(saveBodyValidation)}` : "";
      const saveObjectVersionDataEntry = saveObjectVersionData !== void 0 ? `, "objectVersionData": ${JSON.stringify(saveObjectVersionData)}` : "";
      return write(`{"header": ${JSON.stringify(header)}, "name": "${name2}", ${compressionInfoEntry}${saveBodyValidationEntry}${saveObjectVersionDataEntry}, "levels": {`, false);
    };
  }
});

// node_modules/@etothepii/satisfactory-file-parser/build/index.js
var require_build = __commonJS({
  "node_modules/@etothepii/satisfactory-file-parser/build/index.js"(exports2) {
    "use strict";
    var __createBinding = exports2 && exports2.__createBinding || (Object.create ? (function(o, m, k, k2) {
      if (k2 === void 0) k2 = k;
      var desc = Object.getOwnPropertyDescriptor(m, k);
      if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
        desc = { enumerable: true, get: function() {
          return m[k];
        } };
      }
      Object.defineProperty(o, k2, desc);
    }) : (function(o, m, k, k2) {
      if (k2 === void 0) k2 = k;
      o[k2] = m[k];
    }));
    var __exportStar = exports2 && exports2.__exportStar || function(m, exports3) {
      for (var p in m) if (p !== "default" && !Object.prototype.hasOwnProperty.call(exports3, p)) __createBinding(exports3, m, p);
    };
    Object.defineProperty(exports2, "__esModule", { value: true });
    __exportStar(require_parser(), exports2);
    __exportStar(require_alignment_enum(), exports2);
    __exportStar(require_binary_operable_interface(), exports2);
    __exportStar(require_binary_readable_interface(), exports2);
    __exportStar(require_binary_writable_interface(), exports2);
    __exportStar(require_byte_reader_class(), exports2);
    __exportStar(require_byte_writer_class(), exports2);
    __exportStar(require_context_reader(), exports2);
    __exportStar(require_context_writer(), exports2);
    __exportStar(require_hierarchical_version_context(), exports2);
    __exportStar(require_reader_writer_context(), exports2);
    __exportStar(require_parser_error(), exports2);
    __exportStar(require_blueprint_config_version(), exports2);
    __exportStar(require_blueprint_config(), exports2);
    __exportStar(require_blueprint_header_version(), exports2);
    __exportStar(require_blueprint_header(), exports2);
    __exportStar(require_blueprint_reader(), exports2);
    __exportStar(require_blueprint_writer(), exports2);
    __exportStar(require_blueprint_types(), exports2);
    __exportStar(require_edit_constants(), exports2);
    __exportStar(require_data_blob(), exports2);
    __exportStar(require_factory_game_custom_version(), exports2);
    __exportStar(require_level_to_destroyed_actors_map(), exports2);
    __exportStar(require_level(), exports2);
    __exportStar(require_object_references_list(), exports2);
    __exportStar(require_satisfactory_save_header(), exports2);
    __exportStar(require_satisfactory_save(), exports2);
    __exportStar(require_save_body_chunks(), exports2);
    __exportStar(require_save_custom_version(), exports2);
    __exportStar(require_save_header_type(), exports2);
    __exportStar(require_save_reader(), exports2);
    __exportStar(require_save_writer(), exports2);
    __exportStar(require_save_types(), exports2);
    __exportStar(require_toc_blob(), exports2);
    __exportStar(require_SaveComponent(), exports2);
    __exportStar(require_SaveEntity(), exports2);
    __exportStar(require_SaveObject(), exports2);
    __exportStar(require_PropertiesList(), exports2);
    __exportStar(require_AbstractBaseProperty(), exports2);
    __exportStar(require_BoolProperty(), exports2);
    __exportStar(require_ByteProperty(), exports2);
    __exportStar(require_DoubleProperty(), exports2);
    __exportStar(require_EnumProperty(), exports2);
    __exportStar(require_FloatProperty(), exports2);
    __exportStar(require_Int64Property(), exports2);
    __exportStar(require_Int8Property(), exports2);
    __exportStar(require_InterfaceProperty(), exports2);
    __exportStar(require_IntProperty(), exports2);
    __exportStar(require_NameProperty(), exports2);
    __exportStar(require_ObjectProperty(), exports2);
    __exportStar(require_SingleProperty(), exports2);
    __exportStar(require_SoftObjectProperty(), exports2);
    __exportStar(require_StrProperty(), exports2);
    __exportStar(require_TextProperty(), exports2);
    __exportStar(require_Uint32Property(), exports2);
    __exportStar(require_Uint64Property(), exports2);
    __exportStar(require_Uint8Property(), exports2);
    __exportStar(require_ArrayProperty(), exports2);
    __exportStar(require_ArrayPropertySpecificTypes(), exports2);
    __exportStar(require_MapProperty(), exports2);
    __exportStar(require_SetProperty(), exports2);
    __exportStar(require_SetPropertySpecificTypes(), exports2);
    __exportStar(require_StructProperty(), exports2);
    __exportStar(require_BuildableSubsystemSpecialProperties(), exports2);
    __exportStar(require_CircuitSpecialProperties(), exports2);
    __exportStar(require_ConveyorChainActorSpecialProperties(), exports2);
    __exportStar(require_ConveyorSpecialProperties(), exports2);
    __exportStar(require_EmptySpecialProperties(), exports2);
    __exportStar(require_ObjectsListSpecialProperties(), exports2);
    __exportStar(require_PlayerSpecialProperties(), exports2);
    __exportStar(require_PowerLineSpecialProperties(), exports2);
    __exportStar(require_runtime_buildable_instance_data_version(), exports2);
    __exportStar(require_SpecialDroneActionProperties(), exports2);
    __exportStar(require_SpecialProperties(), exports2);
    __exportStar(require_VehicleSpecialProperties(), exports2);
    __exportStar(require_col4(), exports2);
    __exportStar(require_DynamicStructPropertyValue(), exports2);
    __exportStar(require_FGDynamicStruct(), exports2);
    __exportStar(require_GUIDInfo(), exports2);
    __exportStar(require_MD5Hash(), exports2);
    __exportStar(require_ObjectReference(), exports2);
    __exportStar(require_SaveBodyValidation(), exports2);
    __exportStar(require_SoftObjectReference(), exports2);
    __exportStar(require_Transform(), exports2);
    __exportStar(require_vec2(), exports2);
    __exportStar(require_vec3(), exports2);
    __exportStar(require_vec4(), exports2);
    __exportStar(require_VehiclePhysicsData(), exports2);
    __exportStar(require_FClientIdentityInfo(), exports2);
    __exportStar(require_FColor(), exports2);
    __exportStar(require_FConveyorBeltItem(), exports2);
    __exportStar(require_FConveyorChainSplineSegment(), exports2);
    __exportStar(require_FCustomVersion(), exports2);
    __exportStar(require_FCustomVersionContainer(), exports2);
    __exportStar(require_FEngineVersion(), exports2);
    __exportStar(require_FInventoryItem(), exports2);
    __exportStar(require_FLinearColor(), exports2);
    __exportStar(require_FLocalUserNetIdBundle(), exports2);
    __exportStar(require_FPackageFileVersion(), exports2);
    __exportStar(require_FPlayerInfoHandle(), exports2);
    __exportStar(require_FPropertyTag(), exports2);
    __exportStar(require_FPropertyTagNode(), exports2);
    __exportStar(require_FSaveObjectVersionData(), exports2);
    __exportStar(require_FUniqueNetIdRepl(), exports2);
    __exportStar(require_GUID(), exports2);
    __exportStar(require_LBBalancerIndexing(), exports2);
    __exportStar(require_FICFrameRange(), exports2);
    __exportStar(require_FINDynamicStructHolder(), exports2);
    __exportStar(require_FINGPUT1BufferPixel(), exports2);
    __exportStar(require_FINItemStateFileSystem(), exports2);
    __exportStar(require_FINLuaRuntimePersistenceState(), exports2);
    __exportStar(require_FINNetworkTrace(), exports2);
    __exportStar(require_FLBBalancerIndexing(), exports2);
    __exportStar(require_readable_stream_parser(), exports2);
    __exportStar(require_ETextHistoryType(), exports2);
    __exportStar(require_EUnrealEngineObjectUE5Version(), exports2);
  }
});

// node_modules/pako/dist/pako.cjs.js
var require_pako_cjs = __commonJS({
  "node_modules/pako/dist/pako.cjs.js"(exports2) {
    Object.defineProperty(exports2, Symbol.toStringTag, { value: "Module" });
    var Z_FIXED$1 = 4;
    var Z_BINARY = 0;
    var Z_TEXT = 1;
    var Z_UNKNOWN = 2;
    function zero$1(buf) {
      let len = buf.length;
      while (--len >= 0) buf[len] = 0;
    }
    var STORED_BLOCK = 0;
    var STATIC_TREES = 1;
    var DYN_TREES = 2;
    var LENGTH_CODES = 29;
    var LITERALS = 256;
    var L_CODES = 286;
    var D_CODES = 30;
    var BL_CODES = 19;
    var HEAP_SIZE$1 = 573;
    var MAX_BITS = 15;
    var Buf_size = 16;
    var MAX_BL_BITS = 7;
    var END_BLOCK = 256;
    var REP_3_6 = 16;
    var REPZ_3_10 = 17;
    var REPZ_11_138 = 18;
    var extra_lbits = new Uint8Array([
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      1,
      1,
      1,
      1,
      2,
      2,
      2,
      2,
      3,
      3,
      3,
      3,
      4,
      4,
      4,
      4,
      5,
      5,
      5,
      5,
      0
    ]);
    var extra_dbits = new Uint8Array([
      0,
      0,
      0,
      0,
      1,
      1,
      2,
      2,
      3,
      3,
      4,
      4,
      5,
      5,
      6,
      6,
      7,
      7,
      8,
      8,
      9,
      9,
      10,
      10,
      11,
      11,
      12,
      12,
      13,
      13
    ]);
    var extra_blbits = new Uint8Array([
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      2,
      3,
      7
    ]);
    var bl_order = new Uint8Array([
      16,
      17,
      18,
      0,
      8,
      7,
      9,
      6,
      10,
      5,
      11,
      4,
      12,
      3,
      13,
      2,
      14,
      1,
      15
    ]);
    var DIST_CODE_LEN = 512;
    var static_ltree = new Array(288 * 2);
    zero$1(static_ltree);
    var static_dtree = new Array(D_CODES * 2);
    zero$1(static_dtree);
    var _dist_code = new Array(DIST_CODE_LEN);
    zero$1(_dist_code);
    var _length_code = new Array(256);
    zero$1(_length_code);
    var base_length = new Array(LENGTH_CODES);
    zero$1(base_length);
    var base_dist = new Array(D_CODES);
    zero$1(base_dist);
    var StaticTreeDesc = class {
      constructor(static_tree, extra_bits, extra_base, elems, max_length) {
        this.static_tree = static_tree;
        this.extra_bits = extra_bits;
        this.extra_base = extra_base;
        this.elems = elems;
        this.max_length = max_length;
        this.has_stree = static_tree && static_tree.length;
      }
    };
    var static_l_desc;
    var static_d_desc;
    var static_bl_desc;
    var TreeDesc = class {
      constructor(dyn_tree, stat_desc) {
        this.dyn_tree = dyn_tree;
        this.max_code = 0;
        this.stat_desc = stat_desc;
      }
    };
    var d_code = (dist) => {
      return dist < 256 ? _dist_code[dist] : _dist_code[256 + (dist >>> 7)];
    };
    var put_short = (s, w) => {
      s.pending_buf[s.pending++] = w & 255;
      s.pending_buf[s.pending++] = w >>> 8 & 255;
    };
    var send_bits = (s, value, length) => {
      if (s.bi_valid > Buf_size - length) {
        s.bi_buf |= value << s.bi_valid & 65535;
        put_short(s, s.bi_buf);
        s.bi_buf = value >> Buf_size - s.bi_valid;
        s.bi_valid += length - Buf_size;
      } else {
        s.bi_buf |= value << s.bi_valid & 65535;
        s.bi_valid += length;
      }
    };
    var send_code = (s, c, tree) => {
      send_bits(s, tree[c * 2], tree[c * 2 + 1]);
    };
    var bi_reverse = (code, len) => {
      let res = 0;
      do {
        res |= code & 1;
        code >>>= 1;
        res <<= 1;
      } while (--len > 0);
      return res >>> 1;
    };
    var bi_flush = (s) => {
      if (s.bi_valid === 16) {
        put_short(s, s.bi_buf);
        s.bi_buf = 0;
        s.bi_valid = 0;
      } else if (s.bi_valid >= 8) {
        s.pending_buf[s.pending++] = s.bi_buf & 255;
        s.bi_buf >>= 8;
        s.bi_valid -= 8;
      }
    };
    var gen_bitlen = (s, desc) => {
      const tree = desc.dyn_tree;
      const max_code = desc.max_code;
      const stree = desc.stat_desc.static_tree;
      const has_stree = desc.stat_desc.has_stree;
      const extra = desc.stat_desc.extra_bits;
      const base = desc.stat_desc.extra_base;
      const max_length = desc.stat_desc.max_length;
      let h;
      let n, m;
      let bits;
      let xbits;
      let f;
      let overflow = 0;
      for (bits = 0; bits <= MAX_BITS; bits++) s.bl_count[bits] = 0;
      tree[s.heap[s.heap_max] * 2 + 1] = 0;
      for (h = s.heap_max + 1; h < HEAP_SIZE$1; h++) {
        n = s.heap[h];
        bits = tree[tree[n * 2 + 1] * 2 + 1] + 1;
        if (bits > max_length) {
          bits = max_length;
          overflow++;
        }
        tree[n * 2 + 1] = bits;
        if (n > max_code) continue;
        s.bl_count[bits]++;
        xbits = 0;
        if (n >= base) xbits = extra[n - base];
        f = tree[n * 2];
        s.opt_len += f * (bits + xbits);
        if (has_stree) s.static_len += f * (stree[n * 2 + 1] + xbits);
      }
      if (overflow === 0) return;
      do {
        bits = max_length - 1;
        while (s.bl_count[bits] === 0) bits--;
        s.bl_count[bits]--;
        s.bl_count[bits + 1] += 2;
        s.bl_count[max_length]--;
        overflow -= 2;
      } while (overflow > 0);
      for (bits = max_length; bits !== 0; bits--) {
        n = s.bl_count[bits];
        while (n !== 0) {
          m = s.heap[--h];
          if (m > max_code) continue;
          if (tree[m * 2 + 1] !== bits) {
            s.opt_len += (bits - tree[m * 2 + 1]) * tree[m * 2];
            tree[m * 2 + 1] = bits;
          }
          n--;
        }
      }
    };
    var gen_codes = (tree, max_code, bl_count) => {
      const next_code = new Array(16);
      let code = 0;
      let bits;
      let n;
      for (bits = 1; bits <= MAX_BITS; bits++) {
        code = code + bl_count[bits - 1] << 1;
        next_code[bits] = code;
      }
      for (n = 0; n <= max_code; n++) {
        let len = tree[n * 2 + 1];
        if (len === 0) continue;
        tree[n * 2] = bi_reverse(next_code[len]++, len);
      }
    };
    var tr_static_init = () => {
      let n;
      let bits;
      let length;
      let code;
      let dist;
      const bl_count = new Array(16);
      length = 0;
      for (code = 0; code < LENGTH_CODES - 1; code++) {
        base_length[code] = length;
        for (n = 0; n < 1 << extra_lbits[code]; n++) _length_code[length++] = code;
      }
      _length_code[length - 1] = code;
      dist = 0;
      for (code = 0; code < 16; code++) {
        base_dist[code] = dist;
        for (n = 0; n < 1 << extra_dbits[code]; n++) _dist_code[dist++] = code;
      }
      dist >>= 7;
      for (; code < D_CODES; code++) {
        base_dist[code] = dist << 7;
        for (n = 0; n < 1 << extra_dbits[code] - 7; n++) _dist_code[256 + dist++] = code;
      }
      for (bits = 0; bits <= MAX_BITS; bits++) bl_count[bits] = 0;
      n = 0;
      while (n <= 143) {
        static_ltree[n * 2 + 1] = 8;
        n++;
        bl_count[8]++;
      }
      while (n <= 255) {
        static_ltree[n * 2 + 1] = 9;
        n++;
        bl_count[9]++;
      }
      while (n <= 279) {
        static_ltree[n * 2 + 1] = 7;
        n++;
        bl_count[7]++;
      }
      while (n <= 287) {
        static_ltree[n * 2 + 1] = 8;
        n++;
        bl_count[8]++;
      }
      gen_codes(static_ltree, 287, bl_count);
      for (n = 0; n < D_CODES; n++) {
        static_dtree[n * 2 + 1] = 5;
        static_dtree[n * 2] = bi_reverse(n, 5);
      }
      static_l_desc = new StaticTreeDesc(static_ltree, extra_lbits, 257, L_CODES, MAX_BITS);
      static_d_desc = new StaticTreeDesc(static_dtree, extra_dbits, 0, D_CODES, MAX_BITS);
      static_bl_desc = new StaticTreeDesc(new Array(0), extra_blbits, 0, BL_CODES, MAX_BL_BITS);
    };
    var init_block = (s) => {
      let n;
      for (n = 0; n < L_CODES; n++) s.dyn_ltree[n * 2] = 0;
      for (n = 0; n < D_CODES; n++) s.dyn_dtree[n * 2] = 0;
      for (n = 0; n < BL_CODES; n++) s.bl_tree[n * 2] = 0;
      s.dyn_ltree[END_BLOCK * 2] = 1;
      s.opt_len = s.static_len = 0;
      s.sym_next = s.matches = 0;
    };
    var bi_windup = (s) => {
      if (s.bi_valid > 8) put_short(s, s.bi_buf);
      else if (s.bi_valid > 0) s.pending_buf[s.pending++] = s.bi_buf;
      s.bi_buf = 0;
      s.bi_valid = 0;
    };
    var smaller = (tree, n, m, depth) => {
      const _n2 = n * 2;
      const _m2 = m * 2;
      return tree[_n2] < tree[_m2] || tree[_n2] === tree[_m2] && depth[n] <= depth[m];
    };
    var pqdownheap = (s, tree, k) => {
      const v = s.heap[k];
      let j = k << 1;
      while (j <= s.heap_len) {
        if (j < s.heap_len && smaller(tree, s.heap[j + 1], s.heap[j], s.depth)) j++;
        if (smaller(tree, v, s.heap[j], s.depth)) break;
        s.heap[k] = s.heap[j];
        k = j;
        j <<= 1;
      }
      s.heap[k] = v;
    };
    var compress_block = (s, ltree, dtree) => {
      let dist;
      let lc;
      let sx = 0;
      let code;
      let extra;
      if (s.sym_next !== 0) do {
        dist = s.pending_buf[s.sym_buf + sx++] & 255;
        dist += (s.pending_buf[s.sym_buf + sx++] & 255) << 8;
        lc = s.pending_buf[s.sym_buf + sx++];
        if (dist === 0) send_code(s, lc, ltree);
        else {
          code = _length_code[lc];
          send_code(s, code + LITERALS + 1, ltree);
          extra = extra_lbits[code];
          if (extra !== 0) {
            lc -= base_length[code];
            send_bits(s, lc, extra);
          }
          dist--;
          code = d_code(dist);
          send_code(s, code, dtree);
          extra = extra_dbits[code];
          if (extra !== 0) {
            dist -= base_dist[code];
            send_bits(s, dist, extra);
          }
        }
      } while (sx < s.sym_next);
      send_code(s, END_BLOCK, ltree);
    };
    var build_tree = (s, desc) => {
      const tree = desc.dyn_tree;
      const stree = desc.stat_desc.static_tree;
      const has_stree = desc.stat_desc.has_stree;
      const elems = desc.stat_desc.elems;
      let n, m;
      let max_code = -1;
      let node;
      s.heap_len = 0;
      s.heap_max = HEAP_SIZE$1;
      for (n = 0; n < elems; n++) if (tree[n * 2] !== 0) {
        s.heap[++s.heap_len] = max_code = n;
        s.depth[n] = 0;
      } else tree[n * 2 + 1] = 0;
      while (s.heap_len < 2) {
        node = s.heap[++s.heap_len] = max_code < 2 ? ++max_code : 0;
        tree[node * 2] = 1;
        s.depth[node] = 0;
        s.opt_len--;
        if (has_stree) s.static_len -= stree[node * 2 + 1];
      }
      desc.max_code = max_code;
      for (n = s.heap_len >> 1; n >= 1; n--) pqdownheap(s, tree, n);
      node = elems;
      do {
        n = s.heap[1];
        s.heap[1] = s.heap[s.heap_len--];
        pqdownheap(s, tree, 1);
        m = s.heap[1];
        s.heap[--s.heap_max] = n;
        s.heap[--s.heap_max] = m;
        tree[node * 2] = tree[n * 2] + tree[m * 2];
        s.depth[node] = (s.depth[n] >= s.depth[m] ? s.depth[n] : s.depth[m]) + 1;
        tree[n * 2 + 1] = tree[m * 2 + 1] = node;
        s.heap[1] = node++;
        pqdownheap(s, tree, 1);
      } while (s.heap_len >= 2);
      s.heap[--s.heap_max] = s.heap[1];
      gen_bitlen(s, desc);
      gen_codes(tree, max_code, s.bl_count);
    };
    var scan_tree = (s, tree, max_code) => {
      let n;
      let prevlen = -1;
      let curlen;
      let nextlen = tree[1];
      let count = 0;
      let max_count = 7;
      let min_count = 4;
      if (nextlen === 0) {
        max_count = 138;
        min_count = 3;
      }
      tree[(max_code + 1) * 2 + 1] = 65535;
      for (n = 0; n <= max_code; n++) {
        curlen = nextlen;
        nextlen = tree[(n + 1) * 2 + 1];
        if (++count < max_count && curlen === nextlen) continue;
        else if (count < min_count) s.bl_tree[curlen * 2] += count;
        else if (curlen !== 0) {
          if (curlen !== prevlen) s.bl_tree[curlen * 2]++;
          s.bl_tree[REP_3_6 * 2]++;
        } else if (count <= 10) s.bl_tree[REPZ_3_10 * 2]++;
        else s.bl_tree[REPZ_11_138 * 2]++;
        count = 0;
        prevlen = curlen;
        if (nextlen === 0) {
          max_count = 138;
          min_count = 3;
        } else if (curlen === nextlen) {
          max_count = 6;
          min_count = 3;
        } else {
          max_count = 7;
          min_count = 4;
        }
      }
    };
    var send_tree = (s, tree, max_code) => {
      let n;
      let prevlen = -1;
      let curlen;
      let nextlen = tree[1];
      let count = 0;
      let max_count = 7;
      let min_count = 4;
      if (nextlen === 0) {
        max_count = 138;
        min_count = 3;
      }
      for (n = 0; n <= max_code; n++) {
        curlen = nextlen;
        nextlen = tree[(n + 1) * 2 + 1];
        if (++count < max_count && curlen === nextlen) continue;
        else if (count < min_count) do
          send_code(s, curlen, s.bl_tree);
        while (--count !== 0);
        else if (curlen !== 0) {
          if (curlen !== prevlen) {
            send_code(s, curlen, s.bl_tree);
            count--;
          }
          send_code(s, REP_3_6, s.bl_tree);
          send_bits(s, count - 3, 2);
        } else if (count <= 10) {
          send_code(s, REPZ_3_10, s.bl_tree);
          send_bits(s, count - 3, 3);
        } else {
          send_code(s, REPZ_11_138, s.bl_tree);
          send_bits(s, count - 11, 7);
        }
        count = 0;
        prevlen = curlen;
        if (nextlen === 0) {
          max_count = 138;
          min_count = 3;
        } else if (curlen === nextlen) {
          max_count = 6;
          min_count = 3;
        } else {
          max_count = 7;
          min_count = 4;
        }
      }
    };
    var build_bl_tree = (s) => {
      let max_blindex;
      scan_tree(s, s.dyn_ltree, s.l_desc.max_code);
      scan_tree(s, s.dyn_dtree, s.d_desc.max_code);
      build_tree(s, s.bl_desc);
      for (max_blindex = BL_CODES - 1; max_blindex >= 3; max_blindex--) if (s.bl_tree[bl_order[max_blindex] * 2 + 1] !== 0) break;
      s.opt_len += 3 * (max_blindex + 1) + 5 + 5 + 4;
      return max_blindex;
    };
    var send_all_trees = (s, lcodes, dcodes, blcodes) => {
      let rank2;
      send_bits(s, lcodes - 257, 5);
      send_bits(s, dcodes - 1, 5);
      send_bits(s, blcodes - 4, 4);
      for (rank2 = 0; rank2 < blcodes; rank2++) send_bits(s, s.bl_tree[bl_order[rank2] * 2 + 1], 3);
      send_tree(s, s.dyn_ltree, lcodes - 1);
      send_tree(s, s.dyn_dtree, dcodes - 1);
    };
    var detect_data_type = (s) => {
      let block_mask = 4093624447;
      let n;
      for (n = 0; n <= 31; n++, block_mask >>>= 1) if (block_mask & 1 && s.dyn_ltree[n * 2] !== 0) return Z_BINARY;
      if (s.dyn_ltree[18] !== 0 || s.dyn_ltree[20] !== 0 || s.dyn_ltree[26] !== 0) return Z_TEXT;
      for (n = 32; n < LITERALS; n++) if (s.dyn_ltree[n * 2] !== 0) return Z_TEXT;
      return Z_BINARY;
    };
    var static_init_done = false;
    var _tr_init = (s) => {
      if (!static_init_done) {
        tr_static_init();
        static_init_done = true;
      }
      s.l_desc = new TreeDesc(s.dyn_ltree, static_l_desc);
      s.d_desc = new TreeDesc(s.dyn_dtree, static_d_desc);
      s.bl_desc = new TreeDesc(s.bl_tree, static_bl_desc);
      s.bi_buf = 0;
      s.bi_valid = 0;
      init_block(s);
    };
    var _tr_stored_block = (s, buf, stored_len, last) => {
      send_bits(s, (STORED_BLOCK << 1) + (last ? 1 : 0), 3);
      bi_windup(s);
      put_short(s, stored_len);
      put_short(s, ~stored_len);
      if (stored_len) s.pending_buf.set(s.window.subarray(buf, buf + stored_len), s.pending);
      s.pending += stored_len;
    };
    var _tr_align = (s) => {
      send_bits(s, STATIC_TREES << 1, 3);
      send_code(s, END_BLOCK, static_ltree);
      bi_flush(s);
    };
    var _tr_flush_block = (s, buf, stored_len, last) => {
      let opt_lenb, static_lenb;
      let max_blindex = 0;
      if (s.level > 0) {
        if (s.strm.data_type === Z_UNKNOWN) s.strm.data_type = detect_data_type(s);
        build_tree(s, s.l_desc);
        build_tree(s, s.d_desc);
        max_blindex = build_bl_tree(s);
        opt_lenb = s.opt_len + 3 + 7 >>> 3;
        static_lenb = s.static_len + 3 + 7 >>> 3;
        if (static_lenb <= opt_lenb || s.strategy === Z_FIXED$1) opt_lenb = static_lenb;
      } else opt_lenb = static_lenb = stored_len + 5;
      if (stored_len + 4 <= opt_lenb && buf !== -1) _tr_stored_block(s, buf, stored_len, last);
      else if (s.strategy === Z_FIXED$1 || static_lenb === opt_lenb) {
        send_bits(s, (STATIC_TREES << 1) + (last ? 1 : 0), 3);
        compress_block(s, static_ltree, static_dtree);
      } else {
        send_bits(s, (DYN_TREES << 1) + (last ? 1 : 0), 3);
        send_all_trees(s, s.l_desc.max_code + 1, s.d_desc.max_code + 1, max_blindex + 1);
        compress_block(s, s.dyn_ltree, s.dyn_dtree);
      }
      init_block(s);
      if (last) bi_windup(s);
    };
    var _tr_tally = (s, dist, lc) => {
      s.pending_buf[s.sym_buf + s.sym_next++] = dist;
      s.pending_buf[s.sym_buf + s.sym_next++] = dist >> 8;
      s.pending_buf[s.sym_buf + s.sym_next++] = lc;
      if (dist === 0) s.dyn_ltree[lc * 2]++;
      else {
        s.matches++;
        dist--;
        s.dyn_ltree[(_length_code[lc] + LITERALS + 1) * 2]++;
        s.dyn_dtree[d_code(dist) * 2]++;
      }
      return s.sym_next === s.sym_end;
    };
    var adler32 = (adler, buf, len, pos2) => {
      let s1 = adler & 65535 | 0, s2 = adler >>> 16 & 65535 | 0, n = 0;
      while (len !== 0) {
        n = len > 2e3 ? 2e3 : len;
        len -= n;
        do {
          s1 = s1 + buf[pos2++] | 0;
          s2 = s2 + s1 | 0;
        } while (--n);
        s1 %= 65521;
        s2 %= 65521;
      }
      return s1 | s2 << 16 | 0;
    };
    var makeTable = () => {
      const table = new Uint32Array(256 * 8);
      let c;
      for (let n = 0; n < 256; n++) {
        c = n;
        for (let k = 0; k < 8; k++) c = c & 1 ? 3988292384 ^ c >>> 1 : c >>> 1;
        table[n] = c;
      }
      for (let n = 0; n < 256; n++) {
        c = table[n];
        for (let k = 256; k < 256 * 8; k += 256) {
          c = table[c & 255] ^ c >>> 8;
          table[k + n] = c;
        }
      }
      return table;
    };
    var crcTable = makeTable();
    var crc32 = (crc, buf, len, pos2) => {
      const t = crcTable;
      const end = pos2 + len;
      let i = pos2;
      crc ^= -1;
      for (const end8 = end - 7; i < end8; i += 8) {
        crc ^= buf[i] | buf[i + 1] << 8 | buf[i + 2] << 16 | buf[i + 3] << 24;
        crc = t[1792 + (crc & 255)] ^ t[1536 + (crc >>> 8 & 255)] ^ t[1280 + (crc >>> 16 & 255)] ^ t[1024 + (crc >>> 24)] ^ t[768 + buf[i + 4]] ^ t[512 + buf[i + 5]] ^ t[256 + buf[i + 6]] ^ t[buf[i + 7]];
      }
      for (; i < end; i++) crc = crc >>> 8 ^ t[(crc ^ buf[i]) & 255];
      return crc ^ -1;
    };
    var messages_default = {
      2: "need dictionary",
      1: "stream end",
      0: "",
      "-1": "file error",
      "-2": "stream error",
      "-3": "data error",
      "-4": "insufficient memory",
      "-5": "buffer error",
      "-6": "incompatible version"
    };
    var Z_NO_FLUSH = 0;
    var Z_PARTIAL_FLUSH = 1;
    var Z_SYNC_FLUSH = 2;
    var Z_FULL_FLUSH = 3;
    var Z_FINISH = 4;
    var Z_BLOCK = 5;
    var Z_TREES = 6;
    var Z_OK = 0;
    var Z_STREAM_END = 1;
    var Z_NEED_DICT = 2;
    var Z_ERRNO = -1;
    var Z_STREAM_ERROR = -2;
    var Z_DATA_ERROR = -3;
    var Z_MEM_ERROR = -4;
    var Z_BUF_ERROR = -5;
    var Z_FILTERED = 1;
    var Z_HUFFMAN_ONLY = 2;
    var Z_RLE = 3;
    var Z_FIXED = 4;
    var Z_DEFAULT_STRATEGY = 0;
    var MAX_MEM_LEVEL = 9;
    var MAX_WBITS = 15;
    var DEF_MEM_LEVEL = 8;
    var HEAP_SIZE = 573;
    var MIN_MATCH = 3;
    var MAX_MATCH = 258;
    var MIN_LOOKAHEAD = 262;
    var PRESET_DICT = 32;
    var INIT_STATE = 42;
    var GZIP_STATE = 57;
    var EXTRA_STATE = 69;
    var NAME_STATE = 73;
    var COMMENT_STATE = 91;
    var HCRC_STATE = 103;
    var BUSY_STATE = 113;
    var FINISH_STATE = 666;
    var BS_NEED_MORE = 1;
    var BS_BLOCK_DONE = 2;
    var BS_FINISH_STARTED = 3;
    var BS_FINISH_DONE = 4;
    var OS_CODE = 3;
    var err = (strm, errorCode) => {
      strm.msg = messages_default[errorCode];
      return errorCode;
    };
    var rank = (f) => {
      return f * 2 - (f > 4 ? 9 : 0);
    };
    var zero = (buf) => {
      let len = buf.length;
      while (--len >= 0) buf[len] = 0;
    };
    var slide_hash = (s) => {
      let n, m;
      let p;
      let wsize = s.w_size;
      n = s.hash_size;
      p = n;
      do {
        m = s.head[--p];
        s.head[p] = m >= wsize ? m - wsize : 0;
      } while (--n);
      n = wsize;
      p = n;
      do {
        m = s.prev[--p];
        s.prev[p] = m >= wsize ? m - wsize : 0;
      } while (--n);
    };
    var HASH = (s, prev, data) => (prev << s.hash_shift ^ data) & s.hash_mask;
    var INSERT_STRING = (s, str) => {
      let h;
      if (s.legacy_hash) h = s.ins_h = HASH(s, s.ins_h, s.window[str + MIN_MATCH - 1]);
      else {
        const w = s.window;
        const value = w[str] | w[str + 1] << 8 | w[str + 2] << 16 | w[str + 3] << 24;
        h = s.ins_h = Math.imul(value, 66521) + 66521 >>> 16 & s.hash_mask;
      }
      const hash_head = s.prev[str & s.w_mask] = s.head[h];
      s.head[h] = str;
      return hash_head;
    };
    var flush_pending = (strm) => {
      const s = strm.state;
      let len = s.pending;
      if (len > strm.avail_out) len = strm.avail_out;
      if (len === 0) return;
      strm.output.set(s.pending_buf.subarray(s.pending_out, s.pending_out + len), strm.next_out);
      strm.next_out += len;
      s.pending_out += len;
      strm.total_out += len;
      strm.avail_out -= len;
      s.pending -= len;
      if (s.pending === 0) s.pending_out = 0;
    };
    var flush_block_only = (s, last) => {
      _tr_flush_block(s, s.block_start >= 0 ? s.block_start : -1, s.strstart - s.block_start, last);
      s.block_start = s.strstart;
      flush_pending(s.strm);
    };
    var put_byte = (s, b) => {
      s.pending_buf[s.pending++] = b;
    };
    var putShortMSB = (s, b) => {
      s.pending_buf[s.pending++] = b >>> 8 & 255;
      s.pending_buf[s.pending++] = b & 255;
    };
    var read_buf = (strm, buf, start, size) => {
      let len = strm.avail_in;
      if (len > size) len = size;
      if (len === 0) return 0;
      strm.avail_in -= len;
      buf.set(strm.input.subarray(strm.next_in, strm.next_in + len), start);
      if (strm.state.wrap === 1) strm.adler = adler32(strm.adler, buf, len, start);
      else if (strm.state.wrap === 2) strm.adler = crc32(strm.adler, buf, len, start);
      strm.next_in += len;
      strm.total_in += len;
      return len;
    };
    var longest_match = (s, cur_match) => {
      let chain_length = s.max_chain_length;
      let scan = s.strstart;
      let match;
      let len;
      let best_len = s.prev_length;
      let nice_match = s.nice_match;
      const limit = s.strstart > s.w_size - MIN_LOOKAHEAD ? s.strstart - (s.w_size - MIN_LOOKAHEAD) : 0;
      const _win = s.window;
      const wmask = s.w_mask;
      const prev = s.prev;
      const strend = s.strstart + MAX_MATCH;
      let scan_end1 = _win[scan + best_len - 1];
      let scan_end = _win[scan + best_len];
      if (s.prev_length >= s.good_match) chain_length >>= 2;
      if (nice_match > s.lookahead) nice_match = s.lookahead;
      do {
        match = cur_match;
        if (_win[match + best_len] !== scan_end || _win[match + best_len - 1] !== scan_end1 || _win[match] !== _win[scan] || _win[++match] !== _win[scan + 1]) continue;
        scan += 2;
        match++;
        do
          ;
        while (_win[++scan] === _win[++match] && _win[++scan] === _win[++match] && _win[++scan] === _win[++match] && _win[++scan] === _win[++match] && _win[++scan] === _win[++match] && _win[++scan] === _win[++match] && _win[++scan] === _win[++match] && _win[++scan] === _win[++match] && scan < strend);
        len = MAX_MATCH - (strend - scan);
        scan = strend - MAX_MATCH;
        if (len > best_len) {
          s.match_start = cur_match;
          best_len = len;
          if (len >= nice_match) break;
          scan_end1 = _win[scan + best_len - 1];
          scan_end = _win[scan + best_len];
        }
      } while ((cur_match = prev[cur_match & wmask]) > limit && --chain_length !== 0);
      if (best_len <= s.lookahead) return best_len;
      return s.lookahead;
    };
    var fill_window = (s) => {
      const _w_size = s.w_size;
      let n, more, str;
      do {
        more = s.window_size - s.lookahead - s.strstart;
        if (s.strstart >= _w_size + (_w_size - MIN_LOOKAHEAD)) {
          s.window.set(s.window.subarray(_w_size, _w_size + _w_size - more), 0);
          s.match_start -= _w_size;
          s.strstart -= _w_size;
          s.block_start -= _w_size;
          if (s.insert > s.strstart) s.insert = s.strstart;
          slide_hash(s);
          more += _w_size;
        }
        if (s.strm.avail_in === 0) break;
        n = read_buf(s.strm, s.window, s.strstart + s.lookahead, more);
        s.lookahead += n;
        if (!s.legacy_hash) {
          if (s.lookahead + s.insert > MIN_MATCH) {
            str = s.strstart - s.insert;
            while (s.insert) {
              INSERT_STRING(s, str);
              str++;
              s.insert--;
              if (s.lookahead + s.insert <= MIN_MATCH) break;
            }
          }
        } else if (s.lookahead + s.insert >= MIN_MATCH) {
          str = s.strstart - s.insert;
          s.ins_h = s.window[str];
          s.ins_h = HASH(s, s.ins_h, s.window[str + 1]);
          while (s.insert) {
            INSERT_STRING(s, str);
            str++;
            s.insert--;
            if (s.lookahead + s.insert < MIN_MATCH) break;
          }
        }
      } while (s.lookahead < MIN_LOOKAHEAD && s.strm.avail_in !== 0);
    };
    var deflate_stored = (s, flush) => {
      let min_block = s.pending_buf_size - 5 > s.w_size ? s.w_size : s.pending_buf_size - 5;
      let len, left, have, last = 0;
      let used = s.strm.avail_in;
      do {
        len = 65535;
        have = s.bi_valid + 42 >> 3;
        if (s.strm.avail_out < have) break;
        have = s.strm.avail_out - have;
        left = s.strstart - s.block_start;
        if (len > left + s.strm.avail_in) len = left + s.strm.avail_in;
        if (len > have) len = have;
        if (len < min_block && (len === 0 && flush !== 4 || flush === 0 || len !== left + s.strm.avail_in)) break;
        last = flush === 4 && len === left + s.strm.avail_in ? 1 : 0;
        _tr_stored_block(s, 0, 0, last);
        s.pending_buf[s.pending - 4] = len;
        s.pending_buf[s.pending - 3] = len >> 8;
        s.pending_buf[s.pending - 2] = ~len;
        s.pending_buf[s.pending - 1] = ~len >> 8;
        flush_pending(s.strm);
        if (left) {
          if (left > len) left = len;
          s.strm.output.set(s.window.subarray(s.block_start, s.block_start + left), s.strm.next_out);
          s.strm.next_out += left;
          s.strm.avail_out -= left;
          s.strm.total_out += left;
          s.block_start += left;
          len -= left;
        }
        if (len) {
          read_buf(s.strm, s.strm.output, s.strm.next_out, len);
          s.strm.next_out += len;
          s.strm.avail_out -= len;
          s.strm.total_out += len;
        }
      } while (last === 0);
      used -= s.strm.avail_in;
      if (used) {
        if (used >= s.w_size) {
          s.matches = 2;
          s.window.set(s.strm.input.subarray(s.strm.next_in - s.w_size, s.strm.next_in), 0);
          s.strstart = s.w_size;
          s.insert = s.strstart;
        } else {
          if (s.window_size - s.strstart <= used) {
            s.strstart -= s.w_size;
            s.window.set(s.window.subarray(s.w_size, s.w_size + s.strstart), 0);
            if (s.matches < 2) s.matches++;
            if (s.insert > s.strstart) s.insert = s.strstart;
          }
          s.window.set(s.strm.input.subarray(s.strm.next_in - used, s.strm.next_in), s.strstart);
          s.strstart += used;
          s.insert += used > s.w_size - s.insert ? s.w_size - s.insert : used;
        }
        s.block_start = s.strstart;
      }
      if (s.high_water < s.strstart) s.high_water = s.strstart;
      if (last) return BS_FINISH_DONE;
      if (flush !== 0 && flush !== 4 && s.strm.avail_in === 0 && s.strstart === s.block_start) return BS_BLOCK_DONE;
      have = s.window_size - s.strstart;
      if (s.strm.avail_in > have && s.block_start >= s.w_size) {
        s.block_start -= s.w_size;
        s.strstart -= s.w_size;
        s.window.set(s.window.subarray(s.w_size, s.w_size + s.strstart), 0);
        if (s.matches < 2) s.matches++;
        have += s.w_size;
        if (s.insert > s.strstart) s.insert = s.strstart;
      }
      if (have > s.strm.avail_in) have = s.strm.avail_in;
      if (have) {
        read_buf(s.strm, s.window, s.strstart, have);
        s.strstart += have;
        s.insert += have > s.w_size - s.insert ? s.w_size - s.insert : have;
      }
      if (s.high_water < s.strstart) s.high_water = s.strstart;
      have = s.bi_valid + 42 >> 3;
      have = s.pending_buf_size - have > 65535 ? 65535 : s.pending_buf_size - have;
      min_block = have > s.w_size ? s.w_size : have;
      left = s.strstart - s.block_start;
      if (left >= min_block || (left || flush === 4) && flush !== 0 && s.strm.avail_in === 0 && left <= have) {
        len = left > have ? have : left;
        last = flush === 4 && s.strm.avail_in === 0 && len === left ? 1 : 0;
        _tr_stored_block(s, s.block_start, len, last);
        s.block_start += len;
        flush_pending(s.strm);
      }
      return last ? BS_FINISH_STARTED : BS_NEED_MORE;
    };
    var deflate_fast = (s, flush) => {
      let hash_head;
      let bflush;
      for (; ; ) {
        if (s.lookahead < MIN_LOOKAHEAD) {
          fill_window(s);
          if (s.lookahead < MIN_LOOKAHEAD && flush === 0) return BS_NEED_MORE;
          if (s.lookahead === 0) break;
        }
        hash_head = 0;
        if (s.lookahead >= MIN_MATCH) hash_head = INSERT_STRING(s, s.strstart);
        if (hash_head !== 0 && s.strstart - hash_head <= s.w_size - MIN_LOOKAHEAD) s.match_length = longest_match(s, hash_head);
        if (s.match_length >= MIN_MATCH) {
          bflush = _tr_tally(s, s.strstart - s.match_start, s.match_length - MIN_MATCH);
          s.lookahead -= s.match_length;
          if (s.match_length <= s.max_lazy_match && s.lookahead >= MIN_MATCH) {
            s.match_length--;
            do {
              s.strstart++;
              hash_head = INSERT_STRING(s, s.strstart);
            } while (--s.match_length !== 0);
            s.strstart++;
          } else {
            s.strstart += s.match_length;
            s.match_length = 0;
            if (s.legacy_hash) {
              s.ins_h = s.window[s.strstart];
              s.ins_h = HASH(s, s.ins_h, s.window[s.strstart + 1]);
            }
          }
        } else {
          bflush = _tr_tally(s, 0, s.window[s.strstart]);
          s.lookahead--;
          s.strstart++;
        }
        if (bflush) {
          flush_block_only(s, false);
          if (s.strm.avail_out === 0) return BS_NEED_MORE;
        }
      }
      s.insert = s.strstart < MIN_MATCH - 1 ? s.strstart : MIN_MATCH - 1;
      if (flush === 4) {
        flush_block_only(s, true);
        if (s.strm.avail_out === 0) return BS_FINISH_STARTED;
        return BS_FINISH_DONE;
      }
      if (s.sym_next) {
        flush_block_only(s, false);
        if (s.strm.avail_out === 0) return BS_NEED_MORE;
      }
      return BS_BLOCK_DONE;
    };
    var deflate_slow = (s, flush) => {
      let hash_head;
      let bflush;
      let max_insert;
      for (; ; ) {
        if (s.lookahead < MIN_LOOKAHEAD) {
          fill_window(s);
          if (s.lookahead < MIN_LOOKAHEAD && flush === 0) return BS_NEED_MORE;
          if (s.lookahead === 0) break;
        }
        hash_head = 0;
        if (s.lookahead >= MIN_MATCH) hash_head = INSERT_STRING(s, s.strstart);
        s.prev_length = s.match_length;
        s.prev_match = s.match_start;
        s.match_length = MIN_MATCH - 1;
        if (hash_head !== 0 && s.prev_length < s.max_lazy_match && s.strstart - hash_head <= s.w_size - MIN_LOOKAHEAD) {
          s.match_length = longest_match(s, hash_head);
          if (s.match_length <= 5 && (s.strategy === 1 || s.match_length === MIN_MATCH && s.strstart - s.match_start > 4096)) s.match_length = MIN_MATCH - 1;
        }
        if (s.prev_length >= MIN_MATCH && s.match_length <= s.prev_length) {
          max_insert = s.strstart + s.lookahead - MIN_MATCH;
          bflush = _tr_tally(s, s.strstart - 1 - s.prev_match, s.prev_length - MIN_MATCH);
          s.lookahead -= s.prev_length - 1;
          s.prev_length -= 2;
          do
            if (++s.strstart <= max_insert) hash_head = INSERT_STRING(s, s.strstart);
          while (--s.prev_length !== 0);
          s.match_available = 0;
          s.match_length = MIN_MATCH - 1;
          s.strstart++;
          if (bflush) {
            flush_block_only(s, false);
            if (s.strm.avail_out === 0) return BS_NEED_MORE;
          }
        } else if (s.match_available) {
          bflush = _tr_tally(s, 0, s.window[s.strstart - 1]);
          if (bflush)
            flush_block_only(s, false);
          s.strstart++;
          s.lookahead--;
          if (s.strm.avail_out === 0) return BS_NEED_MORE;
        } else {
          s.match_available = 1;
          s.strstart++;
          s.lookahead--;
        }
      }
      if (s.match_available) {
        bflush = _tr_tally(s, 0, s.window[s.strstart - 1]);
        s.match_available = 0;
      }
      s.insert = s.strstart < MIN_MATCH - 1 ? s.strstart : MIN_MATCH - 1;
      if (flush === 4) {
        flush_block_only(s, true);
        if (s.strm.avail_out === 0) return BS_FINISH_STARTED;
        return BS_FINISH_DONE;
      }
      if (s.sym_next) {
        flush_block_only(s, false);
        if (s.strm.avail_out === 0) return BS_NEED_MORE;
      }
      return BS_BLOCK_DONE;
    };
    var deflate_rle = (s, flush) => {
      let bflush;
      let prev;
      let scan, strend;
      const _win = s.window;
      for (; ; ) {
        if (s.lookahead <= MAX_MATCH) {
          fill_window(s);
          if (s.lookahead <= MAX_MATCH && flush === 0) return BS_NEED_MORE;
          if (s.lookahead === 0) break;
        }
        s.match_length = 0;
        if (s.lookahead >= MIN_MATCH && s.strstart > 0) {
          scan = s.strstart - 1;
          prev = _win[scan];
          if (prev === _win[++scan] && prev === _win[++scan] && prev === _win[++scan]) {
            strend = s.strstart + MAX_MATCH;
            do
              ;
            while (prev === _win[++scan] && prev === _win[++scan] && prev === _win[++scan] && prev === _win[++scan] && prev === _win[++scan] && prev === _win[++scan] && prev === _win[++scan] && prev === _win[++scan] && scan < strend);
            s.match_length = MAX_MATCH - (strend - scan);
            if (s.match_length > s.lookahead) s.match_length = s.lookahead;
          }
        }
        if (s.match_length >= MIN_MATCH) {
          bflush = _tr_tally(s, 1, s.match_length - MIN_MATCH);
          s.lookahead -= s.match_length;
          s.strstart += s.match_length;
          s.match_length = 0;
        } else {
          bflush = _tr_tally(s, 0, s.window[s.strstart]);
          s.lookahead--;
          s.strstart++;
        }
        if (bflush) {
          flush_block_only(s, false);
          if (s.strm.avail_out === 0) return BS_NEED_MORE;
        }
      }
      s.insert = 0;
      if (flush === 4) {
        flush_block_only(s, true);
        if (s.strm.avail_out === 0) return BS_FINISH_STARTED;
        return BS_FINISH_DONE;
      }
      if (s.sym_next) {
        flush_block_only(s, false);
        if (s.strm.avail_out === 0) return BS_NEED_MORE;
      }
      return BS_BLOCK_DONE;
    };
    var deflate_huff = (s, flush) => {
      let bflush;
      for (; ; ) {
        if (s.lookahead === 0) {
          fill_window(s);
          if (s.lookahead === 0) {
            if (flush === 0) return BS_NEED_MORE;
            break;
          }
        }
        s.match_length = 0;
        bflush = _tr_tally(s, 0, s.window[s.strstart]);
        s.lookahead--;
        s.strstart++;
        if (bflush) {
          flush_block_only(s, false);
          if (s.strm.avail_out === 0) return BS_NEED_MORE;
        }
      }
      s.insert = 0;
      if (flush === 4) {
        flush_block_only(s, true);
        if (s.strm.avail_out === 0) return BS_FINISH_STARTED;
        return BS_FINISH_DONE;
      }
      if (s.sym_next) {
        flush_block_only(s, false);
        if (s.strm.avail_out === 0) return BS_NEED_MORE;
      }
      return BS_BLOCK_DONE;
    };
    var Config = class {
      constructor(good_length, max_lazy, nice_length, max_chain, func) {
        this.good_length = good_length;
        this.max_lazy = max_lazy;
        this.nice_length = nice_length;
        this.max_chain = max_chain;
        this.func = func;
      }
    };
    var configuration_table = [
      new Config(0, 0, 0, 0, deflate_stored),
      new Config(4, 4, 8, 4, deflate_fast),
      new Config(4, 5, 16, 8, deflate_fast),
      new Config(4, 6, 32, 32, deflate_fast),
      new Config(4, 4, 16, 16, deflate_slow),
      new Config(8, 16, 32, 32, deflate_slow),
      new Config(8, 16, 128, 128, deflate_slow),
      new Config(8, 32, 128, 256, deflate_slow),
      new Config(32, 128, 258, 1024, deflate_slow),
      new Config(32, 258, 258, 4096, deflate_slow)
    ];
    var lm_init = (s) => {
      s.window_size = 2 * s.w_size;
      zero(s.head);
      s.max_lazy_match = configuration_table[s.level].max_lazy;
      s.good_match = configuration_table[s.level].good_length;
      s.nice_match = configuration_table[s.level].nice_length;
      s.max_chain_length = configuration_table[s.level].max_chain;
      s.strstart = 0;
      s.block_start = 0;
      s.lookahead = 0;
      s.insert = 0;
      s.match_length = s.prev_length = MIN_MATCH - 1;
      s.match_available = 0;
      s.ins_h = 0;
    };
    var DeflateState = class {
      constructor() {
        this.strm = null;
        this.status = 0;
        this.pending_buf = null;
        this.pending_buf_size = 0;
        this.pending_out = 0;
        this.pending = 0;
        this.wrap = 0;
        this.gzhead = null;
        this.gzindex = 0;
        this.method = 8;
        this.last_flush = -1;
        this.w_size = 0;
        this.w_bits = 0;
        this.w_mask = 0;
        this.window = null;
        this.window_size = 0;
        this.prev = null;
        this.head = null;
        this.ins_h = 0;
        this.legacy_hash = 0;
        this.hash_size = 0;
        this.hash_bits = 0;
        this.hash_mask = 0;
        this.hash_shift = 0;
        this.block_start = 0;
        this.match_length = 0;
        this.prev_match = 0;
        this.match_available = 0;
        this.strstart = 0;
        this.match_start = 0;
        this.lookahead = 0;
        this.prev_length = 0;
        this.max_chain_length = 0;
        this.max_lazy_match = 0;
        this.level = 0;
        this.strategy = 0;
        this.good_match = 0;
        this.nice_match = 0;
        this.dyn_ltree = new Uint16Array(HEAP_SIZE * 2);
        this.dyn_dtree = /* @__PURE__ */ new Uint16Array(122);
        this.bl_tree = /* @__PURE__ */ new Uint16Array(78);
        zero(this.dyn_ltree);
        zero(this.dyn_dtree);
        zero(this.bl_tree);
        this.l_desc = null;
        this.d_desc = null;
        this.bl_desc = null;
        this.bl_count = /* @__PURE__ */ new Uint16Array(16);
        this.heap = /* @__PURE__ */ new Uint16Array(573);
        zero(this.heap);
        this.heap_len = 0;
        this.heap_max = 0;
        this.depth = /* @__PURE__ */ new Uint16Array(573);
        zero(this.depth);
        this.sym_buf = 0;
        this.lit_bufsize = 0;
        this.sym_next = 0;
        this.sym_end = 0;
        this.opt_len = 0;
        this.static_len = 0;
        this.matches = 0;
        this.insert = 0;
        this.bi_buf = 0;
        this.bi_valid = 0;
      }
    };
    var deflateStateCheck = (strm) => {
      if (!strm) return 1;
      const s = strm.state;
      if (!s || s.strm !== strm || s.status !== INIT_STATE && s.status !== GZIP_STATE && s.status !== EXTRA_STATE && s.status !== NAME_STATE && s.status !== COMMENT_STATE && s.status !== HCRC_STATE && s.status !== BUSY_STATE && s.status !== FINISH_STATE) return 1;
      return 0;
    };
    var deflateResetKeep = (strm) => {
      if (deflateStateCheck(strm)) return err(strm, -2);
      strm.total_in = strm.total_out = 0;
      strm.data_type = 2;
      const s = strm.state;
      s.pending = 0;
      s.pending_out = 0;
      if (s.wrap < 0) s.wrap = -s.wrap;
      s.status = s.wrap === 2 ? GZIP_STATE : s.wrap ? INIT_STATE : BUSY_STATE;
      strm.adler = s.wrap === 2 ? 0 : 1;
      s.last_flush = -2;
      _tr_init(s);
      return 0;
    };
    var deflateReset = (strm) => {
      const ret = deflateResetKeep(strm);
      if (ret === 0) lm_init(strm.state);
      return ret;
    };
    var deflateSetHeader = (strm, head) => {
      if (deflateStateCheck(strm) || strm.state.wrap !== 2) return -2;
      strm.state.gzhead = head;
      return 0;
    };
    var deflateInit2 = (strm, level, method, windowBits, memLevel, strategy, legacyHash) => {
      if (!strm) return -2;
      let wrap = 1;
      if (level === -1) level = 6;
      if (windowBits < 0) {
        wrap = 0;
        windowBits = -windowBits;
      } else if (windowBits > 15) {
        wrap = 2;
        windowBits -= 16;
      }
      if (memLevel < 1 || memLevel > MAX_MEM_LEVEL || method !== 8 || windowBits < 8 || windowBits > 15 || level < 0 || level > 9 || strategy < 0 || strategy > 4 || windowBits === 8 && wrap !== 1) return err(strm, -2);
      if (windowBits === 8) windowBits = 9;
      const s = new DeflateState();
      strm.state = s;
      s.strm = strm;
      s.status = INIT_STATE;
      s.wrap = wrap;
      s.gzhead = null;
      s.w_bits = windowBits;
      s.w_size = 1 << s.w_bits;
      s.w_mask = s.w_size - 1;
      s.legacy_hash = legacyHash ? 1 : 0;
      s.hash_bits = memLevel + 7;
      if (!s.legacy_hash && s.hash_bits < 15) s.hash_bits = 15;
      s.hash_size = 1 << s.hash_bits;
      s.hash_mask = s.hash_size - 1;
      s.hash_shift = ~~((s.hash_bits + MIN_MATCH - 1) / MIN_MATCH);
      s.window = new Uint8Array(s.w_size * 2);
      s.head = new Uint16Array(s.hash_size);
      s.prev = new Uint16Array(s.w_size);
      s.lit_bufsize = 1 << memLevel + 6;
      s.pending_buf_size = s.lit_bufsize * 4;
      s.pending_buf = new Uint8Array(s.pending_buf_size);
      s.sym_buf = s.lit_bufsize;
      s.sym_end = (s.lit_bufsize - 1) * 3;
      s.level = level;
      s.strategy = strategy;
      s.method = method;
      return deflateReset(strm);
    };
    var deflateInit = (strm, level) => {
      return deflateInit2(strm, level, 8, MAX_WBITS, DEF_MEM_LEVEL, 0);
    };
    var deflate$1 = (strm, flush) => {
      if (deflateStateCheck(strm) || flush > 5 || flush < 0) return strm ? err(strm, -2) : -2;
      const s = strm.state;
      if (!strm.output || strm.avail_in !== 0 && !strm.input || s.status === FINISH_STATE && flush !== 4) return err(strm, strm.avail_out === 0 ? -5 : -2);
      const old_flush = s.last_flush;
      s.last_flush = flush;
      if (s.pending !== 0) {
        flush_pending(strm);
        if (strm.avail_out === 0) {
          s.last_flush = -1;
          return 0;
        }
      } else if (strm.avail_in === 0 && rank(flush) <= rank(old_flush) && flush !== 4) return err(strm, -5);
      if (s.status === FINISH_STATE && strm.avail_in !== 0) return err(strm, -5);
      if (s.status === INIT_STATE && s.wrap === 0) s.status = BUSY_STATE;
      if (s.status === INIT_STATE) {
        let header = 8 + (s.w_bits - 8 << 4) << 8;
        let level_flags = -1;
        if (s.strategy >= 2 || s.level < 2) level_flags = 0;
        else if (s.level < 6) level_flags = 1;
        else if (s.level === 6) level_flags = 2;
        else level_flags = 3;
        header |= level_flags << 6;
        if (s.strstart !== 0) header |= PRESET_DICT;
        header += 31 - header % 31;
        putShortMSB(s, header);
        if (s.strstart !== 0) {
          putShortMSB(s, strm.adler >>> 16);
          putShortMSB(s, strm.adler & 65535);
        }
        strm.adler = 1;
        s.status = BUSY_STATE;
        flush_pending(strm);
        if (s.pending !== 0) {
          s.last_flush = -1;
          return 0;
        }
      }
      if (s.status === GZIP_STATE) {
        strm.adler = 0;
        put_byte(s, 31);
        put_byte(s, 139);
        put_byte(s, 8);
        if (!s.gzhead) {
          put_byte(s, 0);
          put_byte(s, 0);
          put_byte(s, 0);
          put_byte(s, 0);
          put_byte(s, 0);
          put_byte(s, s.level === 9 ? 2 : s.strategy >= 2 || s.level < 2 ? 4 : 0);
          put_byte(s, OS_CODE);
          s.status = BUSY_STATE;
          flush_pending(strm);
          if (s.pending !== 0) {
            s.last_flush = -1;
            return 0;
          }
        } else {
          put_byte(s, (s.gzhead.text ? 1 : 0) + (s.gzhead.hcrc ? 2 : 0) + (!s.gzhead.extra ? 0 : 4) + (!s.gzhead.name ? 0 : 8) + (!s.gzhead.comment ? 0 : 16));
          put_byte(s, s.gzhead.time & 255);
          put_byte(s, s.gzhead.time >> 8 & 255);
          put_byte(s, s.gzhead.time >> 16 & 255);
          put_byte(s, s.gzhead.time >> 24 & 255);
          put_byte(s, s.level === 9 ? 2 : s.strategy >= 2 || s.level < 2 ? 4 : 0);
          put_byte(s, s.gzhead.os & 255);
          if (s.gzhead.extra && s.gzhead.extra.length) {
            put_byte(s, s.gzhead.extra.length & 255);
            put_byte(s, s.gzhead.extra.length >> 8 & 255);
          }
          if (s.gzhead.hcrc) strm.adler = crc32(strm.adler, s.pending_buf, s.pending, 0);
          s.gzindex = 0;
          s.status = EXTRA_STATE;
        }
      }
      if (s.status === EXTRA_STATE) {
        if (s.gzhead.extra) {
          let beg = s.pending;
          let left = (s.gzhead.extra.length & 65535) - s.gzindex;
          while (s.pending + left > s.pending_buf_size) {
            let copy = s.pending_buf_size - s.pending;
            s.pending_buf.set(s.gzhead.extra.subarray(s.gzindex, s.gzindex + copy), s.pending);
            s.pending = s.pending_buf_size;
            if (s.gzhead.hcrc && s.pending > beg) strm.adler = crc32(strm.adler, s.pending_buf, s.pending - beg, beg);
            s.gzindex += copy;
            flush_pending(strm);
            if (s.pending !== 0) {
              s.last_flush = -1;
              return 0;
            }
            beg = 0;
            left -= copy;
          }
          let gzhead_extra = new Uint8Array(s.gzhead.extra);
          s.pending_buf.set(gzhead_extra.subarray(s.gzindex, s.gzindex + left), s.pending);
          s.pending += left;
          if (s.gzhead.hcrc && s.pending > beg) strm.adler = crc32(strm.adler, s.pending_buf, s.pending - beg, beg);
          s.gzindex = 0;
        }
        s.status = NAME_STATE;
      }
      if (s.status === NAME_STATE) {
        if (s.gzhead.name) {
          let beg = s.pending;
          let val;
          do {
            if (s.pending === s.pending_buf_size) {
              if (s.gzhead.hcrc && s.pending > beg) strm.adler = crc32(strm.adler, s.pending_buf, s.pending - beg, beg);
              flush_pending(strm);
              if (s.pending !== 0) {
                s.last_flush = -1;
                return 0;
              }
              beg = 0;
            }
            if (s.gzindex < s.gzhead.name.length) val = s.gzhead.name.charCodeAt(s.gzindex++) & 255;
            else val = 0;
            put_byte(s, val);
          } while (val !== 0);
          if (s.gzhead.hcrc && s.pending > beg) strm.adler = crc32(strm.adler, s.pending_buf, s.pending - beg, beg);
          s.gzindex = 0;
        }
        s.status = COMMENT_STATE;
      }
      if (s.status === COMMENT_STATE) {
        if (s.gzhead.comment) {
          let beg = s.pending;
          let val;
          do {
            if (s.pending === s.pending_buf_size) {
              if (s.gzhead.hcrc && s.pending > beg) strm.adler = crc32(strm.adler, s.pending_buf, s.pending - beg, beg);
              flush_pending(strm);
              if (s.pending !== 0) {
                s.last_flush = -1;
                return 0;
              }
              beg = 0;
            }
            if (s.gzindex < s.gzhead.comment.length) val = s.gzhead.comment.charCodeAt(s.gzindex++) & 255;
            else val = 0;
            put_byte(s, val);
          } while (val !== 0);
          if (s.gzhead.hcrc && s.pending > beg) strm.adler = crc32(strm.adler, s.pending_buf, s.pending - beg, beg);
        }
        s.status = HCRC_STATE;
      }
      if (s.status === HCRC_STATE) {
        if (s.gzhead.hcrc) {
          if (s.pending + 2 > s.pending_buf_size) {
            flush_pending(strm);
            if (s.pending !== 0) {
              s.last_flush = -1;
              return 0;
            }
          }
          put_byte(s, strm.adler & 255);
          put_byte(s, strm.adler >> 8 & 255);
          strm.adler = 0;
        }
        s.status = BUSY_STATE;
        flush_pending(strm);
        if (s.pending !== 0) {
          s.last_flush = -1;
          return 0;
        }
      }
      if (strm.avail_in !== 0 || s.lookahead !== 0 || flush !== 0 && s.status !== FINISH_STATE) {
        let bstate = s.level === 0 ? deflate_stored(s, flush) : s.strategy === 2 ? deflate_huff(s, flush) : s.strategy === 3 ? deflate_rle(s, flush) : configuration_table[s.level].func(s, flush);
        if (bstate === BS_FINISH_STARTED || bstate === BS_FINISH_DONE) s.status = FINISH_STATE;
        if (bstate === BS_NEED_MORE || bstate === BS_FINISH_STARTED) {
          if (strm.avail_out === 0) s.last_flush = -1;
          return 0;
        }
        if (bstate === BS_BLOCK_DONE) {
          if (flush === 1) _tr_align(s);
          else if (flush !== 5) {
            _tr_stored_block(s, 0, 0, false);
            if (flush === 3) {
              zero(s.head);
              if (s.lookahead === 0) {
                s.strstart = 0;
                s.block_start = 0;
                s.insert = 0;
              }
            }
          }
          flush_pending(strm);
          if (strm.avail_out === 0) {
            s.last_flush = -1;
            return 0;
          }
        }
      }
      if (flush !== 4) return 0;
      if (s.wrap <= 0) return 1;
      if (s.wrap === 2) {
        put_byte(s, strm.adler & 255);
        put_byte(s, strm.adler >> 8 & 255);
        put_byte(s, strm.adler >> 16 & 255);
        put_byte(s, strm.adler >> 24 & 255);
        put_byte(s, strm.total_in & 255);
        put_byte(s, strm.total_in >> 8 & 255);
        put_byte(s, strm.total_in >> 16 & 255);
        put_byte(s, strm.total_in >> 24 & 255);
      } else {
        putShortMSB(s, strm.adler >>> 16);
        putShortMSB(s, strm.adler & 65535);
      }
      flush_pending(strm);
      if (s.wrap > 0) s.wrap = -s.wrap;
      return s.pending !== 0 ? 0 : 1;
    };
    var deflateEnd = (strm) => {
      if (deflateStateCheck(strm)) return -2;
      const status = strm.state.status;
      strm.state = null;
      return status === BUSY_STATE ? err(strm, -3) : 0;
    };
    var deflateSetDictionary = (strm, dictionary) => {
      let dictLength = dictionary.length;
      if (deflateStateCheck(strm)) return -2;
      const s = strm.state;
      const wrap = s.wrap;
      if (wrap === 2 || wrap === 1 && s.status !== INIT_STATE || s.lookahead) return -2;
      if (wrap === 1) strm.adler = adler32(strm.adler, dictionary, dictLength, 0);
      s.wrap = 0;
      if (dictLength >= s.w_size) {
        if (wrap === 0) {
          zero(s.head);
          s.strstart = 0;
          s.block_start = 0;
          s.insert = 0;
        }
        let tmpDict = new Uint8Array(s.w_size);
        tmpDict.set(dictionary.subarray(dictLength - s.w_size, dictLength), 0);
        dictionary = tmpDict;
        dictLength = s.w_size;
      }
      const avail = strm.avail_in;
      const next = strm.next_in;
      const input = strm.input;
      strm.avail_in = dictLength;
      strm.next_in = 0;
      strm.input = dictionary;
      fill_window(s);
      while (s.lookahead >= MIN_MATCH) {
        let str = s.strstart;
        let n = s.lookahead - (MIN_MATCH - 1);
        do {
          INSERT_STRING(s, str);
          str++;
        } while (--n);
        s.strstart = str;
        s.lookahead = MIN_MATCH - 1;
        fill_window(s);
      }
      s.strstart += s.lookahead;
      s.block_start = s.strstart;
      s.insert = s.lookahead;
      s.lookahead = 0;
      s.match_length = s.prev_length = MIN_MATCH - 1;
      s.match_available = 0;
      strm.next_in = next;
      strm.input = input;
      strm.avail_in = avail;
      s.wrap = wrap;
      return 0;
    };
    var BAD$1 = 16209;
    var TYPE$1 = 16191;
    function inflate_fast(strm, start) {
      let _in;
      let last;
      let _out;
      let beg;
      let end;
      let dmax;
      let wsize;
      let whave;
      let wnext;
      let s_window;
      let hold;
      let bits;
      let lcode;
      let dcode;
      let lmask;
      let dmask;
      let here;
      let op;
      let len;
      let dist;
      let from;
      let from_source;
      let input, output;
      const state = strm.state;
      _in = strm.next_in;
      input = strm.input;
      last = _in + (strm.avail_in - 5);
      _out = strm.next_out;
      output = strm.output;
      beg = _out - (start - strm.avail_out);
      end = _out + (strm.avail_out - 257);
      dmax = state.dmax;
      wsize = state.wsize;
      whave = state.whave;
      wnext = state.wnext;
      s_window = state.window;
      hold = state.hold;
      bits = state.bits;
      lcode = state.lencode;
      dcode = state.distcode;
      lmask = (1 << state.lenbits) - 1;
      dmask = (1 << state.distbits) - 1;
      top: do {
        if (bits < 15) {
          hold += input[_in++] << bits;
          bits += 8;
          hold += input[_in++] << bits;
          bits += 8;
        }
        here = lcode[hold & lmask];
        dolen: for (; ; ) {
          op = here >>> 24;
          hold >>>= op;
          bits -= op;
          op = here >>> 16 & 255;
          if (op === 0) output[_out++] = here & 65535;
          else if (op & 16) {
            len = here & 65535;
            op &= 15;
            if (op) {
              if (bits < op) {
                hold += input[_in++] << bits;
                bits += 8;
              }
              len += hold & (1 << op) - 1;
              hold >>>= op;
              bits -= op;
            }
            if (bits < 15) {
              hold += input[_in++] << bits;
              bits += 8;
              hold += input[_in++] << bits;
              bits += 8;
            }
            here = dcode[hold & dmask];
            dodist: for (; ; ) {
              op = here >>> 24;
              hold >>>= op;
              bits -= op;
              op = here >>> 16 & 255;
              if (op & 16) {
                dist = here & 65535;
                op &= 15;
                if (bits < op) {
                  hold += input[_in++] << bits;
                  bits += 8;
                  if (bits < op) {
                    hold += input[_in++] << bits;
                    bits += 8;
                  }
                }
                dist += hold & (1 << op) - 1;
                if (dist > dmax) {
                  strm.msg = "invalid distance too far back";
                  state.mode = BAD$1;
                  break top;
                }
                hold >>>= op;
                bits -= op;
                op = _out - beg;
                if (dist > op) {
                  op = dist - op;
                  if (op > whave) {
                    if (state.sane) {
                      strm.msg = "invalid distance too far back";
                      state.mode = BAD$1;
                      break top;
                    }
                  }
                  from = 0;
                  from_source = s_window;
                  if (wnext === 0) {
                    from += wsize - op;
                    if (op < len) {
                      len -= op;
                      do
                        output[_out++] = s_window[from++];
                      while (--op);
                      from = _out - dist;
                      from_source = output;
                    }
                  } else if (wnext < op) {
                    from += wsize + wnext - op;
                    op -= wnext;
                    if (op < len) {
                      len -= op;
                      do
                        output[_out++] = s_window[from++];
                      while (--op);
                      from = 0;
                      if (wnext < len) {
                        op = wnext;
                        len -= op;
                        do
                          output[_out++] = s_window[from++];
                        while (--op);
                        from = _out - dist;
                        from_source = output;
                      }
                    }
                  } else {
                    from += wnext - op;
                    if (op < len) {
                      len -= op;
                      do
                        output[_out++] = s_window[from++];
                      while (--op);
                      from = _out - dist;
                      from_source = output;
                    }
                  }
                  while (len > 2) {
                    output[_out++] = from_source[from++];
                    output[_out++] = from_source[from++];
                    output[_out++] = from_source[from++];
                    len -= 3;
                  }
                  if (len) {
                    output[_out++] = from_source[from++];
                    if (len > 1) output[_out++] = from_source[from++];
                  }
                } else {
                  from = _out - dist;
                  do {
                    output[_out++] = output[from++];
                    output[_out++] = output[from++];
                    output[_out++] = output[from++];
                    len -= 3;
                  } while (len > 2);
                  if (len) {
                    output[_out++] = output[from++];
                    if (len > 1) output[_out++] = output[from++];
                  }
                }
              } else if ((op & 64) === 0) {
                here = dcode[(here & 65535) + (hold & (1 << op) - 1)];
                continue dodist;
              } else {
                strm.msg = "invalid distance code";
                state.mode = BAD$1;
                break top;
              }
              break;
            }
          } else if ((op & 64) === 0) {
            here = lcode[(here & 65535) + (hold & (1 << op) - 1)];
            continue dolen;
          } else if (op & 32) {
            state.mode = TYPE$1;
            break top;
          } else {
            strm.msg = "invalid literal/length code";
            state.mode = BAD$1;
            break top;
          }
          break;
        }
      } while (_in < last && _out < end);
      len = bits >> 3;
      _in -= len;
      bits -= len << 3;
      hold &= (1 << bits) - 1;
      strm.next_in = _in;
      strm.next_out = _out;
      strm.avail_in = _in < last ? 5 + (last - _in) : 5 - (_in - last);
      strm.avail_out = _out < end ? 257 + (end - _out) : 257 - (_out - end);
      state.hold = hold;
      state.bits = bits;
    }
    var MAXBITS = 15;
    var ENOUGH_LENS$1 = 852;
    var ENOUGH_DISTS$1 = 592;
    var CODES$1 = 0;
    var LENS$1 = 1;
    var DISTS$1 = 2;
    var lbase = new Uint16Array([
      3,
      4,
      5,
      6,
      7,
      8,
      9,
      10,
      11,
      13,
      15,
      17,
      19,
      23,
      27,
      31,
      35,
      43,
      51,
      59,
      67,
      83,
      99,
      115,
      131,
      163,
      195,
      227,
      258,
      0,
      0
    ]);
    var lext = new Uint8Array([
      16,
      16,
      16,
      16,
      16,
      16,
      16,
      16,
      17,
      17,
      17,
      17,
      18,
      18,
      18,
      18,
      19,
      19,
      19,
      19,
      20,
      20,
      20,
      20,
      21,
      21,
      21,
      21,
      16,
      199,
      75
    ]);
    var dbase = new Uint16Array([
      1,
      2,
      3,
      4,
      5,
      7,
      9,
      13,
      17,
      25,
      33,
      49,
      65,
      97,
      129,
      193,
      257,
      385,
      513,
      769,
      1025,
      1537,
      2049,
      3073,
      4097,
      6145,
      8193,
      12289,
      16385,
      24577,
      0,
      0
    ]);
    var dext = new Uint8Array([
      16,
      16,
      16,
      16,
      17,
      17,
      18,
      18,
      19,
      19,
      20,
      20,
      21,
      21,
      22,
      22,
      23,
      23,
      24,
      24,
      25,
      25,
      26,
      26,
      27,
      27,
      28,
      28,
      29,
      29,
      64,
      64
    ]);
    var inflate_table = (type, lens, lens_index, codes, table, table_index, work, opts) => {
      const bits = opts.bits;
      let len = 0;
      let sym = 0;
      let min = 0, max = 0;
      let root = 0;
      let curr = 0;
      let drop = 0;
      let left = 0;
      let used = 0;
      let huff = 0;
      let incr;
      let fill;
      let low;
      let mask;
      let next;
      let base = null;
      let match;
      const count = /* @__PURE__ */ new Uint16Array(16);
      const offs = /* @__PURE__ */ new Uint16Array(16);
      let extra = null;
      let here_bits, here_op, here_val;
      for (len = 0; len <= MAXBITS; len++) count[len] = 0;
      for (sym = 0; sym < codes; sym++) count[lens[lens_index + sym]]++;
      root = bits;
      for (max = MAXBITS; max >= 1; max--) if (count[max] !== 0) break;
      if (root > max) root = max;
      if (max === 0) {
        table[table_index++] = 20971520;
        table[table_index++] = 20971520;
        opts.bits = 1;
        return 0;
      }
      for (min = 1; min < max; min++) if (count[min] !== 0) break;
      if (root < min) root = min;
      left = 1;
      for (len = 1; len <= MAXBITS; len++) {
        left <<= 1;
        left -= count[len];
        if (left < 0) return -1;
      }
      if (left > 0 && (type === CODES$1 || max !== 1)) return -1;
      offs[1] = 0;
      for (len = 1; len < MAXBITS; len++) offs[len + 1] = offs[len] + count[len];
      for (sym = 0; sym < codes; sym++) if (lens[lens_index + sym] !== 0) work[offs[lens[lens_index + sym]]++] = sym;
      if (type === CODES$1) {
        base = extra = work;
        match = 20;
      } else if (type === LENS$1) {
        base = lbase;
        extra = lext;
        match = 257;
      } else {
        base = dbase;
        extra = dext;
        match = 0;
      }
      huff = 0;
      sym = 0;
      len = min;
      next = table_index;
      curr = root;
      drop = 0;
      low = -1;
      used = 1 << root;
      mask = used - 1;
      if (type === LENS$1 && used > ENOUGH_LENS$1 || type === DISTS$1 && used > ENOUGH_DISTS$1) return 1;
      for (; ; ) {
        here_bits = len - drop;
        if (work[sym] + 1 < match) {
          here_op = 0;
          here_val = work[sym];
        } else if (work[sym] >= match) {
          here_op = extra[work[sym] - match];
          here_val = base[work[sym] - match];
        } else {
          here_op = 96;
          here_val = 0;
        }
        incr = 1 << len - drop;
        fill = 1 << curr;
        min = fill;
        do {
          fill -= incr;
          table[next + (huff >> drop) + fill] = here_bits << 24 | here_op << 16 | here_val | 0;
        } while (fill !== 0);
        incr = 1 << len - 1;
        while (huff & incr) incr >>= 1;
        if (incr !== 0) {
          huff &= incr - 1;
          huff += incr;
        } else huff = 0;
        sym++;
        if (--count[len] === 0) {
          if (len === max) break;
          len = lens[lens_index + work[sym]];
        }
        if (len > root && (huff & mask) !== low) {
          if (drop === 0) drop = root;
          next += min;
          curr = len - drop;
          left = 1 << curr;
          while (curr + drop < max) {
            left -= count[curr + drop];
            if (left <= 0) break;
            curr++;
            left <<= 1;
          }
          used += 1 << curr;
          if (type === LENS$1 && used > ENOUGH_LENS$1 || type === DISTS$1 && used > ENOUGH_DISTS$1) return 1;
          low = huff & mask;
          table[low] = root << 24 | curr << 16 | next - table_index | 0;
        }
      }
      if (huff !== 0) table[next + huff] = len - drop << 24 | 4194304;
      opts.bits = root;
      return 0;
    };
    var CODES = 0;
    var LENS = 1;
    var DISTS = 2;
    var HEAD = 16180;
    var FLAGS = 16181;
    var TIME = 16182;
    var OS = 16183;
    var EXLEN = 16184;
    var EXTRA = 16185;
    var NAME = 16186;
    var COMMENT = 16187;
    var HCRC = 16188;
    var DICTID = 16189;
    var DICT = 16190;
    var TYPE = 16191;
    var TYPEDO = 16192;
    var STORED = 16193;
    var COPY_ = 16194;
    var COPY = 16195;
    var TABLE = 16196;
    var LENLENS = 16197;
    var CODELENS = 16198;
    var LEN_ = 16199;
    var LEN = 16200;
    var LENEXT = 16201;
    var DIST = 16202;
    var DISTEXT = 16203;
    var MATCH = 16204;
    var LIT = 16205;
    var CHECK = 16206;
    var LENGTH = 16207;
    var DONE = 16208;
    var BAD = 16209;
    var MEM = 16210;
    var SYNC = 16211;
    var ENOUGH_LENS = 852;
    var ENOUGH_DISTS = 592;
    var DEF_WBITS = 15;
    var zswap32 = (q) => {
      return (q >>> 24 & 255) + (q >>> 8 & 65280) + ((q & 65280) << 8) + ((q & 255) << 24);
    };
    var InflateState = class {
      constructor() {
        this.strm = null;
        this.mode = 0;
        this.last = false;
        this.wrap = 0;
        this.havedict = false;
        this.flags = 0;
        this.dmax = 0;
        this.check = 0;
        this.total = 0;
        this.head = null;
        this.wbits = 0;
        this.wsize = 0;
        this.whave = 0;
        this.wnext = 0;
        this.window = null;
        this.hold = 0;
        this.bits = 0;
        this.length = 0;
        this.offset = 0;
        this.extra = 0;
        this.lencode = null;
        this.distcode = null;
        this.lenbits = 0;
        this.distbits = 0;
        this.ncode = 0;
        this.nlen = 0;
        this.ndist = 0;
        this.have = 0;
        this.next = null;
        this.lens = /* @__PURE__ */ new Uint16Array(320);
        this.work = /* @__PURE__ */ new Uint16Array(288);
        this.lendyn = null;
        this.distdyn = null;
        this.sane = 0;
        this.back = 0;
        this.was = 0;
      }
    };
    var inflateStateCheck = (strm) => {
      if (!strm) return 1;
      const state = strm.state;
      if (!state || state.strm !== strm || state.mode < HEAD || state.mode > SYNC) return 1;
      return 0;
    };
    var inflateResetKeep = (strm) => {
      if (inflateStateCheck(strm)) return -2;
      const state = strm.state;
      strm.total_in = strm.total_out = state.total = 0;
      strm.msg = "";
      if (state.wrap) strm.adler = state.wrap & 1;
      state.mode = HEAD;
      state.last = 0;
      state.havedict = 0;
      state.flags = -1;
      state.dmax = 32768;
      state.head = null;
      state.hold = 0;
      state.bits = 0;
      state.lencode = state.lendyn = new Int32Array(ENOUGH_LENS);
      state.distcode = state.distdyn = new Int32Array(ENOUGH_DISTS);
      state.sane = 1;
      state.back = -1;
      return 0;
    };
    var inflateReset = (strm) => {
      if (inflateStateCheck(strm)) return -2;
      const state = strm.state;
      state.wsize = 0;
      state.whave = 0;
      state.wnext = 0;
      return inflateResetKeep(strm);
    };
    var inflateReset2 = (strm, windowBits) => {
      let wrap;
      if (inflateStateCheck(strm)) return -2;
      const state = strm.state;
      if (windowBits < 0) {
        wrap = 0;
        windowBits = -windowBits;
      } else {
        wrap = (windowBits >> 4) + 5;
        if (windowBits < 48) windowBits &= 15;
      }
      if (windowBits && (windowBits < 8 || windowBits > 15)) return -2;
      if (state.window !== null && state.wbits !== windowBits) state.window = null;
      state.wrap = wrap;
      state.wbits = windowBits;
      return inflateReset(strm);
    };
    var inflateInit2 = (strm, windowBits) => {
      if (!strm) return -2;
      const state = new InflateState();
      strm.state = state;
      state.strm = strm;
      state.window = null;
      state.mode = HEAD;
      const ret = inflateReset2(strm, windowBits);
      if (ret !== 0) strm.state = null;
      return ret;
    };
    var inflateInit = (strm) => {
      return inflateInit2(strm, DEF_WBITS);
    };
    var virgin = true;
    var lenfix;
    var distfix;
    var fixedtables = (state) => {
      if (virgin) {
        lenfix = /* @__PURE__ */ new Int32Array(512);
        distfix = /* @__PURE__ */ new Int32Array(32);
        let sym = 0;
        while (sym < 144) state.lens[sym++] = 8;
        while (sym < 256) state.lens[sym++] = 9;
        while (sym < 280) state.lens[sym++] = 7;
        while (sym < 288) state.lens[sym++] = 8;
        inflate_table(LENS, state.lens, 0, 288, lenfix, 0, state.work, { bits: 9 });
        sym = 0;
        while (sym < 32) state.lens[sym++] = 5;
        inflate_table(DISTS, state.lens, 0, 32, distfix, 0, state.work, { bits: 5 });
        virgin = false;
      }
      state.lencode = lenfix;
      state.lenbits = 9;
      state.distcode = distfix;
      state.distbits = 5;
    };
    var updatewindow = (strm, src, end, copy) => {
      let dist;
      const state = strm.state;
      if (state.window === null) state.window = new Uint8Array(1 << state.wbits);
      if (state.wsize === 0) {
        state.wsize = 1 << state.wbits;
        state.wnext = 0;
        state.whave = 0;
      }
      if (copy >= state.wsize) {
        state.window.set(src.subarray(end - state.wsize, end), 0);
        state.wnext = 0;
        state.whave = state.wsize;
      } else {
        dist = state.wsize - state.wnext;
        if (dist > copy) dist = copy;
        state.window.set(src.subarray(end - copy, end - copy + dist), state.wnext);
        copy -= dist;
        if (copy) {
          state.window.set(src.subarray(end - copy, end), 0);
          state.wnext = copy;
          state.whave = state.wsize;
        } else {
          state.wnext += dist;
          if (state.wnext === state.wsize) state.wnext = 0;
          if (state.whave < state.wsize) state.whave += dist;
        }
      }
      return 0;
    };
    var inflate$1 = (strm, flush) => {
      let state;
      let input, output;
      let next;
      let put;
      let have, left;
      let hold;
      let bits;
      let _in, _out;
      let copy;
      let from;
      let from_source;
      let here = 0;
      let here_bits, here_op, here_val;
      let last_bits, last_op, last_val;
      let len;
      let ret;
      const hbuf = /* @__PURE__ */ new Uint8Array(4);
      let opts;
      let n;
      const order = new Uint8Array([
        16,
        17,
        18,
        0,
        8,
        7,
        9,
        6,
        10,
        5,
        11,
        4,
        12,
        3,
        13,
        2,
        14,
        1,
        15
      ]);
      if (inflateStateCheck(strm) || !strm.output || !strm.input && strm.avail_in !== 0) return -2;
      state = strm.state;
      if (state.mode === TYPE) state.mode = TYPEDO;
      put = strm.next_out;
      output = strm.output;
      left = strm.avail_out;
      next = strm.next_in;
      input = strm.input;
      have = strm.avail_in;
      hold = state.hold;
      bits = state.bits;
      _in = have;
      _out = left;
      ret = 0;
      inf_leave: for (; ; ) switch (state.mode) {
        case HEAD:
          if (state.wrap === 0) {
            state.mode = TYPEDO;
            break;
          }
          while (bits < 16) {
            if (have === 0) break inf_leave;
            have--;
            hold += input[next++] << bits;
            bits += 8;
          }
          if (state.wrap & 2 && hold === 35615) {
            if (state.wbits === 0) state.wbits = 15;
            state.check = 0;
            hbuf[0] = hold & 255;
            hbuf[1] = hold >>> 8 & 255;
            state.check = crc32(state.check, hbuf, 2, 0);
            hold = 0;
            bits = 0;
            state.mode = FLAGS;
            break;
          }
          if (state.head) state.head.done = false;
          if (!(state.wrap & 1) || (((hold & 255) << 8) + (hold >> 8)) % 31) {
            strm.msg = "incorrect header check";
            state.mode = BAD;
            break;
          }
          if ((hold & 15) !== 8) {
            strm.msg = "unknown compression method";
            state.mode = BAD;
            break;
          }
          hold >>>= 4;
          bits -= 4;
          len = (hold & 15) + 8;
          if (state.wbits === 0) state.wbits = len;
          if (len > 15 || len > state.wbits) {
            strm.msg = "invalid window size";
            state.mode = BAD;
            break;
          }
          state.dmax = 1 << state.wbits;
          state.flags = 0;
          strm.adler = state.check = 1;
          state.mode = hold & 512 ? DICTID : TYPE;
          hold = 0;
          bits = 0;
          break;
        case FLAGS:
          while (bits < 16) {
            if (have === 0) break inf_leave;
            have--;
            hold += input[next++] << bits;
            bits += 8;
          }
          state.flags = hold;
          if ((state.flags & 255) !== 8) {
            strm.msg = "unknown compression method";
            state.mode = BAD;
            break;
          }
          if (state.flags & 57344) {
            strm.msg = "unknown header flags set";
            state.mode = BAD;
            break;
          }
          if (state.head) state.head.text = hold >> 8 & 1;
          if (state.flags & 512 && state.wrap & 4) {
            hbuf[0] = hold & 255;
            hbuf[1] = hold >>> 8 & 255;
            state.check = crc32(state.check, hbuf, 2, 0);
          }
          hold = 0;
          bits = 0;
          state.mode = TIME;
        case TIME:
          while (bits < 32) {
            if (have === 0) break inf_leave;
            have--;
            hold += input[next++] << bits;
            bits += 8;
          }
          if (state.head) state.head.time = hold >>> 0;
          if (state.flags & 512 && state.wrap & 4) {
            hbuf[0] = hold & 255;
            hbuf[1] = hold >>> 8 & 255;
            hbuf[2] = hold >>> 16 & 255;
            hbuf[3] = hold >>> 24 & 255;
            state.check = crc32(state.check, hbuf, 4, 0);
          }
          hold = 0;
          bits = 0;
          state.mode = OS;
        case OS:
          while (bits < 16) {
            if (have === 0) break inf_leave;
            have--;
            hold += input[next++] << bits;
            bits += 8;
          }
          if (state.head) {
            state.head.xflags = hold & 255;
            state.head.os = hold >> 8;
          }
          if (state.flags & 512 && state.wrap & 4) {
            hbuf[0] = hold & 255;
            hbuf[1] = hold >>> 8 & 255;
            state.check = crc32(state.check, hbuf, 2, 0);
          }
          hold = 0;
          bits = 0;
          state.mode = EXLEN;
        case EXLEN:
          if (state.flags & 1024) {
            while (bits < 16) {
              if (have === 0) break inf_leave;
              have--;
              hold += input[next++] << bits;
              bits += 8;
            }
            state.length = hold;
            if (state.head) state.head.extra_len = hold;
            if (state.flags & 512 && state.wrap & 4) {
              hbuf[0] = hold & 255;
              hbuf[1] = hold >>> 8 & 255;
              state.check = crc32(state.check, hbuf, 2, 0);
            }
            hold = 0;
            bits = 0;
          } else if (state.head) state.head.extra = null;
          state.mode = EXTRA;
        case EXTRA:
          if (state.flags & 1024) {
            copy = state.length;
            if (copy > have) copy = have;
            if (copy) {
              if (state.head) {
                len = state.head.extra_len - state.length;
                if (!state.head.extra) state.head.extra = new Uint8Array(state.head.extra_len);
                state.head.extra.set(input.subarray(next, next + copy), len);
              }
              if (state.flags & 512 && state.wrap & 4) state.check = crc32(state.check, input, copy, next);
              have -= copy;
              next += copy;
              state.length -= copy;
            }
            if (state.length) break inf_leave;
          }
          state.length = 0;
          state.mode = NAME;
        case NAME:
          if (state.flags & 2048) {
            if (have === 0) break inf_leave;
            copy = 0;
            do {
              len = input[next + copy++];
              if (state.head && len && state.length < 65536) {
                state.head.name += String.fromCharCode(len);
                state.length++;
              }
            } while (len && copy < have);
            if (state.flags & 512 && state.wrap & 4) state.check = crc32(state.check, input, copy, next);
            have -= copy;
            next += copy;
            if (len) break inf_leave;
          } else if (state.head) state.head.name = null;
          state.length = 0;
          state.mode = COMMENT;
        case COMMENT:
          if (state.flags & 4096) {
            if (have === 0) break inf_leave;
            copy = 0;
            do {
              len = input[next + copy++];
              if (state.head && len && state.length < 65536) {
                state.head.comment += String.fromCharCode(len);
                state.length++;
              }
            } while (len && copy < have);
            if (state.flags & 512 && state.wrap & 4) state.check = crc32(state.check, input, copy, next);
            have -= copy;
            next += copy;
            if (len) break inf_leave;
          } else if (state.head) state.head.comment = null;
          state.mode = HCRC;
        case HCRC:
          if (state.flags & 512) {
            while (bits < 16) {
              if (have === 0) break inf_leave;
              have--;
              hold += input[next++] << bits;
              bits += 8;
            }
            if (state.wrap & 4 && hold !== (state.check & 65535)) {
              strm.msg = "header crc mismatch";
              state.mode = BAD;
              break;
            }
            hold = 0;
            bits = 0;
          }
          if (state.head) {
            state.head.hcrc = state.flags >> 9 & 1;
            state.head.done = true;
          }
          strm.adler = state.check = 0;
          state.mode = TYPE;
          break;
        case DICTID:
          while (bits < 32) {
            if (have === 0) break inf_leave;
            have--;
            hold += input[next++] << bits;
            bits += 8;
          }
          strm.adler = state.check = zswap32(hold);
          hold = 0;
          bits = 0;
          state.mode = DICT;
        case DICT:
          if (state.havedict === 0) {
            strm.next_out = put;
            strm.avail_out = left;
            strm.next_in = next;
            strm.avail_in = have;
            state.hold = hold;
            state.bits = bits;
            return 2;
          }
          strm.adler = state.check = 1;
          state.mode = TYPE;
        case TYPE:
          if (flush === 5 || flush === 6) break inf_leave;
        case TYPEDO:
          if (state.last) {
            hold >>>= bits & 7;
            bits -= bits & 7;
            state.mode = CHECK;
            break;
          }
          while (bits < 3) {
            if (have === 0) break inf_leave;
            have--;
            hold += input[next++] << bits;
            bits += 8;
          }
          state.last = hold & 1;
          hold >>>= 1;
          bits -= 1;
          switch (hold & 3) {
            case 0:
              state.mode = STORED;
              break;
            case 1:
              fixedtables(state);
              state.mode = LEN_;
              if (flush === 6) {
                hold >>>= 2;
                bits -= 2;
                break inf_leave;
              }
              break;
            case 2:
              state.mode = TABLE;
              break;
            case 3:
              strm.msg = "invalid block type";
              state.mode = BAD;
          }
          hold >>>= 2;
          bits -= 2;
          break;
        case STORED:
          hold >>>= bits & 7;
          bits -= bits & 7;
          while (bits < 32) {
            if (have === 0) break inf_leave;
            have--;
            hold += input[next++] << bits;
            bits += 8;
          }
          if ((hold & 65535) !== (hold >>> 16 ^ 65535)) {
            strm.msg = "invalid stored block lengths";
            state.mode = BAD;
            break;
          }
          state.length = hold & 65535;
          hold = 0;
          bits = 0;
          state.mode = COPY_;
          if (flush === 6) break inf_leave;
        case COPY_:
          state.mode = COPY;
        case COPY:
          copy = state.length;
          if (copy) {
            if (copy > have) copy = have;
            if (copy > left) copy = left;
            if (copy === 0) break inf_leave;
            output.set(input.subarray(next, next + copy), put);
            have -= copy;
            next += copy;
            left -= copy;
            put += copy;
            state.length -= copy;
            break;
          }
          state.mode = TYPE;
          break;
        case TABLE:
          while (bits < 14) {
            if (have === 0) break inf_leave;
            have--;
            hold += input[next++] << bits;
            bits += 8;
          }
          state.nlen = (hold & 31) + 257;
          hold >>>= 5;
          bits -= 5;
          state.ndist = (hold & 31) + 1;
          hold >>>= 5;
          bits -= 5;
          state.ncode = (hold & 15) + 4;
          hold >>>= 4;
          bits -= 4;
          if (state.nlen > 286 || state.ndist > 30) {
            strm.msg = "too many length or distance symbols";
            state.mode = BAD;
            break;
          }
          state.have = 0;
          state.mode = LENLENS;
        case LENLENS:
          while (state.have < state.ncode) {
            while (bits < 3) {
              if (have === 0) break inf_leave;
              have--;
              hold += input[next++] << bits;
              bits += 8;
            }
            state.lens[order[state.have++]] = hold & 7;
            hold >>>= 3;
            bits -= 3;
          }
          while (state.have < 19) state.lens[order[state.have++]] = 0;
          state.lencode = state.lendyn;
          state.lenbits = 7;
          opts = { bits: state.lenbits };
          ret = inflate_table(CODES, state.lens, 0, 19, state.lencode, 0, state.work, opts);
          state.lenbits = opts.bits;
          if (ret) {
            strm.msg = "invalid code lengths set";
            state.mode = BAD;
            break;
          }
          state.have = 0;
          state.mode = CODELENS;
        case CODELENS:
          while (state.have < state.nlen + state.ndist) {
            for (; ; ) {
              here = state.lencode[hold & (1 << state.lenbits) - 1];
              here_bits = here >>> 24;
              here_op = here >>> 16 & 255;
              here_val = here & 65535;
              if (here_bits <= bits) break;
              if (have === 0) break inf_leave;
              have--;
              hold += input[next++] << bits;
              bits += 8;
            }
            if (here_val < 16) {
              hold >>>= here_bits;
              bits -= here_bits;
              state.lens[state.have++] = here_val;
            } else {
              if (here_val === 16) {
                n = here_bits + 2;
                while (bits < n) {
                  if (have === 0) break inf_leave;
                  have--;
                  hold += input[next++] << bits;
                  bits += 8;
                }
                hold >>>= here_bits;
                bits -= here_bits;
                if (state.have === 0) {
                  strm.msg = "invalid bit length repeat";
                  state.mode = BAD;
                  break;
                }
                len = state.lens[state.have - 1];
                copy = 3 + (hold & 3);
                hold >>>= 2;
                bits -= 2;
              } else if (here_val === 17) {
                n = here_bits + 3;
                while (bits < n) {
                  if (have === 0) break inf_leave;
                  have--;
                  hold += input[next++] << bits;
                  bits += 8;
                }
                hold >>>= here_bits;
                bits -= here_bits;
                len = 0;
                copy = 3 + (hold & 7);
                hold >>>= 3;
                bits -= 3;
              } else {
                n = here_bits + 7;
                while (bits < n) {
                  if (have === 0) break inf_leave;
                  have--;
                  hold += input[next++] << bits;
                  bits += 8;
                }
                hold >>>= here_bits;
                bits -= here_bits;
                len = 0;
                copy = 11 + (hold & 127);
                hold >>>= 7;
                bits -= 7;
              }
              if (state.have + copy > state.nlen + state.ndist) {
                strm.msg = "invalid bit length repeat";
                state.mode = BAD;
                break;
              }
              while (copy--) state.lens[state.have++] = len;
            }
          }
          if (state.mode === BAD) break;
          if (state.lens[256] === 0) {
            strm.msg = "invalid code -- missing end-of-block";
            state.mode = BAD;
            break;
          }
          state.lenbits = 9;
          opts = { bits: state.lenbits };
          ret = inflate_table(LENS, state.lens, 0, state.nlen, state.lencode, 0, state.work, opts);
          state.lenbits = opts.bits;
          if (ret) {
            strm.msg = "invalid literal/lengths set";
            state.mode = BAD;
            break;
          }
          state.distbits = 6;
          state.distcode = state.distdyn;
          opts = { bits: state.distbits };
          ret = inflate_table(DISTS, state.lens, state.nlen, state.ndist, state.distcode, 0, state.work, opts);
          state.distbits = opts.bits;
          if (ret) {
            strm.msg = "invalid distances set";
            state.mode = BAD;
            break;
          }
          state.mode = LEN_;
          if (flush === 6) break inf_leave;
        case LEN_:
          state.mode = LEN;
        case LEN:
          if (have >= 6 && left >= 258) {
            strm.next_out = put;
            strm.avail_out = left;
            strm.next_in = next;
            strm.avail_in = have;
            state.hold = hold;
            state.bits = bits;
            inflate_fast(strm, _out);
            put = strm.next_out;
            output = strm.output;
            left = strm.avail_out;
            next = strm.next_in;
            input = strm.input;
            have = strm.avail_in;
            hold = state.hold;
            bits = state.bits;
            if (state.mode === TYPE) state.back = -1;
            break;
          }
          state.back = 0;
          for (; ; ) {
            here = state.lencode[hold & (1 << state.lenbits) - 1];
            here_bits = here >>> 24;
            here_op = here >>> 16 & 255;
            here_val = here & 65535;
            if (here_bits <= bits) break;
            if (have === 0) break inf_leave;
            have--;
            hold += input[next++] << bits;
            bits += 8;
          }
          if (here_op && (here_op & 240) === 0) {
            last_bits = here_bits;
            last_op = here_op;
            last_val = here_val;
            for (; ; ) {
              here = state.lencode[last_val + ((hold & (1 << last_bits + last_op) - 1) >> last_bits)];
              here_bits = here >>> 24;
              here_op = here >>> 16 & 255;
              here_val = here & 65535;
              if (last_bits + here_bits <= bits) break;
              if (have === 0) break inf_leave;
              have--;
              hold += input[next++] << bits;
              bits += 8;
            }
            hold >>>= last_bits;
            bits -= last_bits;
            state.back += last_bits;
          }
          hold >>>= here_bits;
          bits -= here_bits;
          state.back += here_bits;
          state.length = here_val;
          if (here_op === 0) {
            state.mode = LIT;
            break;
          }
          if (here_op & 32) {
            state.back = -1;
            state.mode = TYPE;
            break;
          }
          if (here_op & 64) {
            strm.msg = "invalid literal/length code";
            state.mode = BAD;
            break;
          }
          state.extra = here_op & 15;
          state.mode = LENEXT;
        case LENEXT:
          if (state.extra) {
            n = state.extra;
            while (bits < n) {
              if (have === 0) break inf_leave;
              have--;
              hold += input[next++] << bits;
              bits += 8;
            }
            state.length += hold & (1 << state.extra) - 1;
            hold >>>= state.extra;
            bits -= state.extra;
            state.back += state.extra;
          }
          state.was = state.length;
          state.mode = DIST;
        case DIST:
          for (; ; ) {
            here = state.distcode[hold & (1 << state.distbits) - 1];
            here_bits = here >>> 24;
            here_op = here >>> 16 & 255;
            here_val = here & 65535;
            if (here_bits <= bits) break;
            if (have === 0) break inf_leave;
            have--;
            hold += input[next++] << bits;
            bits += 8;
          }
          if ((here_op & 240) === 0) {
            last_bits = here_bits;
            last_op = here_op;
            last_val = here_val;
            for (; ; ) {
              here = state.distcode[last_val + ((hold & (1 << last_bits + last_op) - 1) >> last_bits)];
              here_bits = here >>> 24;
              here_op = here >>> 16 & 255;
              here_val = here & 65535;
              if (last_bits + here_bits <= bits) break;
              if (have === 0) break inf_leave;
              have--;
              hold += input[next++] << bits;
              bits += 8;
            }
            hold >>>= last_bits;
            bits -= last_bits;
            state.back += last_bits;
          }
          hold >>>= here_bits;
          bits -= here_bits;
          state.back += here_bits;
          if (here_op & 64) {
            strm.msg = "invalid distance code";
            state.mode = BAD;
            break;
          }
          state.offset = here_val;
          state.extra = here_op & 15;
          state.mode = DISTEXT;
        case DISTEXT:
          if (state.extra) {
            n = state.extra;
            while (bits < n) {
              if (have === 0) break inf_leave;
              have--;
              hold += input[next++] << bits;
              bits += 8;
            }
            state.offset += hold & (1 << state.extra) - 1;
            hold >>>= state.extra;
            bits -= state.extra;
            state.back += state.extra;
          }
          if (state.offset > state.dmax) {
            strm.msg = "invalid distance too far back";
            state.mode = BAD;
            break;
          }
          state.mode = MATCH;
        case MATCH:
          if (left === 0) break inf_leave;
          copy = _out - left;
          if (state.offset > copy) {
            copy = state.offset - copy;
            if (copy > state.whave) {
              if (state.sane) {
                strm.msg = "invalid distance too far back";
                state.mode = BAD;
                break;
              }
            }
            if (copy > state.wnext) {
              copy -= state.wnext;
              from = state.wsize - copy;
            } else from = state.wnext - copy;
            if (copy > state.length) copy = state.length;
            from_source = state.window;
          } else {
            from_source = output;
            from = put - state.offset;
            copy = state.length;
          }
          if (copy > left) copy = left;
          left -= copy;
          state.length -= copy;
          do
            output[put++] = from_source[from++];
          while (--copy);
          if (state.length === 0) state.mode = LEN;
          break;
        case LIT:
          if (left === 0) break inf_leave;
          output[put++] = state.length;
          left--;
          state.mode = LEN;
          break;
        case CHECK:
          if (state.wrap) {
            while (bits < 32) {
              if (have === 0) break inf_leave;
              have--;
              hold |= input[next++] << bits;
              bits += 8;
            }
            _out -= left;
            strm.total_out += _out;
            state.total += _out;
            if (state.wrap & 4 && _out) strm.adler = state.check = state.flags ? crc32(state.check, output, _out, put - _out) : adler32(state.check, output, _out, put - _out);
            _out = left;
            if (state.wrap & 4 && (state.flags ? hold : zswap32(hold)) !== state.check) {
              strm.msg = "incorrect data check";
              state.mode = BAD;
              break;
            }
            hold = 0;
            bits = 0;
          }
          state.mode = LENGTH;
        case LENGTH:
          if (state.wrap && state.flags) {
            while (bits < 32) {
              if (have === 0) break inf_leave;
              have--;
              hold += input[next++] << bits;
              bits += 8;
            }
            if (state.wrap & 4 && hold !== (state.total & 4294967295)) {
              strm.msg = "incorrect length check";
              state.mode = BAD;
              break;
            }
            hold = 0;
            bits = 0;
          }
          state.mode = DONE;
        case DONE:
          ret = 1;
          break inf_leave;
        case BAD:
          ret = -3;
          break inf_leave;
        case MEM:
          return -4;
        case SYNC:
        default:
          return -2;
      }
      strm.next_out = put;
      strm.avail_out = left;
      strm.next_in = next;
      strm.avail_in = have;
      state.hold = hold;
      state.bits = bits;
      if (state.wsize || _out !== strm.avail_out && state.mode < BAD && (state.mode < CHECK || flush !== 4)) {
        if (updatewindow(strm, strm.output, strm.next_out, _out - strm.avail_out)) {
          state.mode = MEM;
          return -4;
        }
      }
      _in -= strm.avail_in;
      _out -= strm.avail_out;
      strm.total_in += _in;
      strm.total_out += _out;
      state.total += _out;
      if (state.wrap & 4 && _out) strm.adler = state.check = state.flags ? crc32(state.check, output, _out, strm.next_out - _out) : adler32(state.check, output, _out, strm.next_out - _out);
      strm.data_type = state.bits + (state.last ? 64 : 0) + (state.mode === TYPE ? 128 : 0) + (state.mode === LEN_ || state.mode === COPY_ ? 256 : 0);
      if ((_in === 0 && _out === 0 || flush === 4) && ret === 0) ret = -5;
      return ret;
    };
    var inflateEnd = (strm) => {
      if (inflateStateCheck(strm)) return -2;
      let state = strm.state;
      if (state.window) state.window = null;
      strm.state = null;
      return 0;
    };
    var inflateGetHeader = (strm, head) => {
      if (inflateStateCheck(strm)) return -2;
      const state = strm.state;
      if ((state.wrap & 2) === 0) return -2;
      state.head = head;
      head.done = false;
      return 0;
    };
    var inflateSetDictionary = (strm, dictionary) => {
      const dictLength = dictionary.length;
      let state;
      let dictid;
      let ret;
      if (inflateStateCheck(strm)) return -2;
      state = strm.state;
      if (state.wrap !== 0 && state.mode !== DICT) return -2;
      if (state.mode === DICT) {
        dictid = 1;
        dictid = adler32(dictid, dictionary, dictLength, 0);
        if (dictid !== state.check) return -3;
      }
      ret = updatewindow(strm, dictionary, dictLength, dictLength);
      if (ret) {
        state.mode = MEM;
        return -4;
      }
      state.havedict = 1;
      return 0;
    };
    var ZStream = class {
      constructor() {
        this.input = null;
        this.next_in = 0;
        this.avail_in = 0;
        this.total_in = 0;
        this.output = null;
        this.next_out = 0;
        this.avail_out = 0;
        this.total_out = 0;
        this.msg = "";
        this.state = null;
        this.data_type = 2;
        this.adler = 0;
      }
    };
    var GZheader = class {
      constructor() {
        this.text = 0;
        this.time = 0;
        this.xflags = 0;
        this.os = 0;
        this.extra = null;
        this.extra_len = 0;
        this.name = "";
        this.comment = "";
        this.hcrc = 0;
        this.done = false;
      }
    };
    var flattenChunks = (chunks) => {
      const result = new Uint8Array(chunks.reduce((len, chunk) => len + chunk.length, 0));
      let pos2 = 0;
      for (const chunk of chunks) {
        result.set(chunk, pos2);
        pos2 += chunk.length;
      }
      return result;
    };
    function _typeof(o) {
      "@babel/helpers - typeof";
      return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(o2) {
        return typeof o2;
      } : function(o2) {
        return o2 && "function" == typeof Symbol && o2.constructor === Symbol && o2 !== Symbol.prototype ? "symbol" : typeof o2;
      }, _typeof(o);
    }
    function toPrimitive(t, r2) {
      if ("object" != _typeof(t) || !t) return t;
      var e = t[Symbol.toPrimitive];
      if (void 0 !== e) {
        var i = e.call(t, r2 || "default");
        if ("object" != _typeof(i)) return i;
        throw new TypeError("@@toPrimitive must return a primitive value.");
      }
      return ("string" === r2 ? String : Number)(t);
    }
    function toPropertyKey(t) {
      var i = toPrimitive(t, "string");
      return "symbol" == _typeof(i) ? i : i + "";
    }
    function _defineProperty(e, r2, t) {
      return (r2 = toPropertyKey(r2)) in e ? Object.defineProperty(e, r2, {
        value: t,
        enumerable: true,
        configurable: true,
        writable: true
      }) : e[r2] = t, e;
    }
    var toString$1 = Object.prototype.toString;
    var defaultOptions$1 = {
      level: -1,
      chunkSize: 16384,
      windowBits: 15,
      memLevel: 8,
      strategy: 0,
      raw: false,
      gzip: false,
      legacyHash: false,
      dictionary: /* @__PURE__ */ new Uint8Array(0)
    };
    var Deflate = class {
      /**
      * Creates a new deflator instance with the specified params. Throws an
      * exception on bad params. See {@link DeflateOptions} for the list of
      * supported options.
      *
      * @example
      * ```javascript
      * import { Deflate } from 'pako'
      *
      * const chunk1 = new Uint8Array([1, 2, 3, 4, 5, 6, 7, 8, 9])
      * const chunk2 = new Uint8Array([10, 11, 12, 13, 14, 15, 16, 17, 18, 19])
      *
      * const deflate = new Deflate({ level: 3 })
      *
      * deflate.push(chunk1, false)
      * deflate.push(chunk2, true)  // true -> last chunk
      *
      * if (deflate.err) throw new Error(deflate.err)
      *
      * console.log(deflate.result)
      * ```
      */
      constructor(options = {}) {
        _defineProperty(this, "options", void 0);
        _defineProperty(
          this,
          /**
          * Error code after deflate finishes. {@link Z_OK} on success.
          * You will not need it in real life, because deflate errors
          * are possible only on wrong options or bad custom `onData` / `onEnd`
          * handlers.
          */
          "err",
          void 0
        );
        _defineProperty(
          this,
          /** Error message, if {@link Deflate.err} is not {@link Z_OK}. */
          "msg",
          void 0
        );
        _defineProperty(this, "ended", void 0);
        _defineProperty(this, "started", void 0);
        _defineProperty(
          this,
          /**
          * Chunks of output data, if {@link Deflate.onData} not overridden.
          * @internal
          */
          "chunks",
          void 0
        );
        _defineProperty(this, "strm", void 0);
        _defineProperty(
          this,
          /**
          * Compressed result, generated by default {@link Deflate.onData}
          * and {@link Deflate.onEnd} handlers. Filled after you push last chunk
          * (call {@link Deflate.push} with {@link Z_FINISH} / `true` param).
          */
          "result",
          void 0
        );
        this.options = Object.assign({}, defaultOptions$1, options);
        const opt = this.options;
        if (opt.raw && opt.windowBits > 0) opt.windowBits = -opt.windowBits;
        else if (opt.gzip && opt.windowBits > 0 && opt.windowBits < 16) opt.windowBits += 16;
        this.err = 0;
        this.msg = "";
        this.ended = false;
        this.started = false;
        this.chunks = [];
        this.result = /* @__PURE__ */ new Uint8Array(0);
        this.strm = new ZStream();
        this.strm.avail_out = 0;
        let status = deflateInit2(this.strm, opt.level, 8, opt.windowBits, opt.memLevel, opt.strategy, opt.legacyHash);
        if (status !== 0) throw new Error(messages_default[status]);
        if (toString$1.call(opt.dictionary) === "[object ArrayBuffer]") opt.dictionary = new Uint8Array(opt.dictionary);
        const dictionary = opt.dictionary;
        if (dictionary.length) {
          if (opt.gzip) throw new Error("dictionary is not supported with gzip");
          status = deflateSetDictionary(this.strm, dictionary);
          if (status !== 0) throw new Error(messages_default[status]);
        }
      }
      /**
      * Sends input data to the deflate pipe, generating {@link Deflate.onData} calls
      * with new compressed chunks. Returns `true` on success. The last data block must
      * have `flush_mode` {@link Z_FINISH} (or `true`). That will flush the internal
      * pending buffers and call {@link Deflate.onEnd}.
      *
      * On failure, calls {@link Deflate.onEnd} with the error code and returns false.
      *
      * @param data input data. Strings will be converted to utf8 byte sequence.
      * @param flush_mode 0..6 for corresponding {@link Z_NO_FLUSH}..{@link Z_TREES} modes.
      *   See constants. Skipped or `false` means {@link Z_NO_FLUSH}, `true` means {@link Z_FINISH}.
      *
      * @example
      * ```javascript
      * push(chunk, false) // push one of data chunks
      * ...
      * push(chunk, true)  // push last chunk
      * ```
      */
      push(data, flush_mode = false) {
        const strm = this.strm;
        const chunkSize = this.options.chunkSize;
        let status;
        let _flush_mode;
        if (this.ended) return false;
        if (typeof flush_mode === "number") _flush_mode = flush_mode;
        else _flush_mode = flush_mode === true ? 4 : 0;
        if (typeof data === "string") strm.input = new TextEncoder().encode(data);
        else if (toString$1.call(data) === "[object ArrayBuffer]") strm.input = new Uint8Array(data);
        else strm.input = data;
        strm.next_in = 0;
        strm.avail_in = strm.input.length;
        if (!this.started) {
          this.started = true;
          this.onStart(strm);
        }
        for (; ; ) {
          if (strm.avail_out === 0) {
            strm.output = new Uint8Array(chunkSize);
            strm.next_out = 0;
            strm.avail_out = chunkSize;
          }
          if ((_flush_mode === 2 || _flush_mode === 3) && strm.avail_out <= 6) {
            this.onData(strm.output.subarray(0, strm.next_out));
            strm.avail_out = 0;
            continue;
          }
          status = deflate$1(strm, _flush_mode);
          if (status === -2) break;
          if (status === 1) {
            if (strm.next_out > 0) this.onData(strm.output.subarray(0, strm.next_out));
            status = deflateEnd(this.strm);
            break;
          }
          if (strm.avail_out === 0) {
            this.onData(strm.output);
            continue;
          }
          if (_flush_mode > 0 && strm.next_out > 0) {
            this.onData(strm.output.subarray(0, strm.next_out));
            strm.avail_out = 0;
            continue;
          }
          if (strm.avail_in === 0) return true;
        }
        this.err = status;
        this.msg = strm.msg || messages_default[status];
        this.ended = true;
        this.onEnd(status);
        return status === 0;
      }
      /**
      * Called once before the first low-level deflate call.
      */
      onStart(strm) {
      }
      /**
      * By default, stores data blocks in the {@link Deflate.chunks} property and glues
      * them in {@link Deflate.onEnd}. Override this handler if you need another behaviour.
      */
      onData(chunk) {
        this.chunks.push(chunk);
      }
      /**
      * Called once after you tell deflate that the input stream is
      * complete ({@link Z_FINISH}). By default, joins the collected {@link Deflate.chunks}
      * into the {@link Deflate.result} property.
      *
      * @param status deflate status. {@link Z_OK} on success, other if not.
      */
      onEnd(status) {
        if (status === 0) this.result = flattenChunks(this.chunks);
        this.chunks = [];
      }
    };
    function deflate(input, options = {}) {
      const deflator = new Deflate(options);
      deflator.push(input, true);
      if (deflator.err) throw new Error(deflator.msg);
      return deflator.result;
    }
    function deflateRaw(input, options = {}) {
      return deflate(input, Object.assign({}, options, { raw: true }));
    }
    function gzip(input, options = {}) {
      return deflate(input, Object.assign({}, options, { gzip: true }));
    }
    function ownKeys(e, r2) {
      var t = Object.keys(e);
      if (Object.getOwnPropertySymbols) {
        var o = Object.getOwnPropertySymbols(e);
        r2 && (o = o.filter(function(r3) {
          return Object.getOwnPropertyDescriptor(e, r3).enumerable;
        })), t.push.apply(t, o);
      }
      return t;
    }
    function _objectSpread2(e) {
      for (var r2 = 1; r2 < arguments.length; r2++) {
        var t = null != arguments[r2] ? arguments[r2] : {};
        r2 % 2 ? ownKeys(Object(t), true).forEach(function(r3) {
          _defineProperty(e, r3, t[r3]);
        }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function(r3) {
          Object.defineProperty(e, r3, Object.getOwnPropertyDescriptor(t, r3));
        });
      }
      return e;
    }
    var toString = Object.prototype.toString;
    var defaultOptions = {
      chunkSize: 1024 * 64,
      windowBits: 15,
      raw: false,
      dictionary: /* @__PURE__ */ new Uint8Array(0)
    };
    var Inflate = class {
      /**
      * Creates a new inflator instance with the specified params. Throws an
      * exception on bad params. See {@link InflateOptions} for the list of
      * supported options.
      *
      * By default, when no options are set, the deflate/gzip data format is
      * autodetected via the wrapper header.
      *
      * @example
      * ```javascript
      * import { Inflate } from 'pako'
      *
      * const chunk1 = new Uint8Array([1, 2, 3, 4, 5, 6, 7, 8, 9])
      * const chunk2 = new Uint8Array([10, 11, 12, 13, 14, 15, 16, 17, 18, 19])
      *
      * const inflate = new Inflate({ level: 3 })
      *
      * inflate.push(chunk1, false)
      * inflate.push(chunk2, true)  // true -> last chunk
      *
      * if (inflate.err) throw new Error(inflate.err)
      *
      * console.log(inflate.result)
      * ```
      */
      constructor(options = {}) {
        _defineProperty(this, "options", void 0);
        _defineProperty(
          this,
          /**
          * Error code after inflate finishes. {@link Z_OK} on success.
          * Should be checked when broken data is possible.
          */
          "err",
          void 0
        );
        _defineProperty(
          this,
          /** Error message, if {@link Inflate.err} is not {@link Z_OK}. */
          "msg",
          void 0
        );
        _defineProperty(
          this,
          /**
          * `true` once the compressed stream has ended. A stream may end before the
          * caller's data does (trailing bytes), so check this to know when to stop
          * pushing - further {@link Inflate.push} calls are no-ops.
          */
          "ended",
          void 0
        );
        _defineProperty(this, "started", void 0);
        _defineProperty(
          this,
          /**
          * Chunks of output data, if {@link Inflate.onData} not overridden.
          * @internal
          */
          "chunks",
          void 0
        );
        _defineProperty(this, "strm", void 0);
        _defineProperty(
          this,
          /**
          * Uncompressed result, generated by default {@link Inflate.onData}
          * and {@link Inflate.onEnd} handlers. Filled after you push last chunk
          * (call {@link Inflate.push} with {@link Z_FINISH} / `true` param).
          */
          "result",
          void 0
        );
        this.options = Object.assign({}, defaultOptions, options);
        const opt = this.options;
        if (opt.raw && opt.windowBits >= 0 && opt.windowBits < 16) {
          opt.windowBits = -opt.windowBits;
          if (opt.windowBits === 0) opt.windowBits = -15;
        }
        if (opt.windowBits >= 0 && opt.windowBits < 16 && !options.windowBits) opt.windowBits += 32;
        if (opt.windowBits > 15 && opt.windowBits < 48) {
          if ((opt.windowBits & 15) === 0) opt.windowBits |= 15;
        }
        this.err = 0;
        this.msg = "";
        this.ended = false;
        this.started = false;
        this.chunks = [];
        this.result = /* @__PURE__ */ new Uint8Array(0);
        this.strm = new ZStream();
        this.strm.avail_out = 0;
        let status = inflateInit2(this.strm, opt.windowBits);
        if (status !== 0) throw new Error(messages_default[status]);
        if (toString.call(opt.dictionary) === "[object ArrayBuffer]") opt.dictionary = new Uint8Array(opt.dictionary);
        const dictionary = opt.dictionary;
        if (opt.raw && dictionary.length) {
          status = inflateSetDictionary(this.strm, dictionary);
          if (status !== 0) throw new Error(messages_default[status]);
        }
      }
      /**
      * Sends input data to the inflate pipe, generating {@link Inflate.onData} calls
      * with new output chunks. Returns `true` on success. If end of stream is
      * detected, {@link Inflate.onEnd} will be called.
      *
      * `flush_mode` is not needed for normal operation, because end of stream
      * is detected automatically. Pass {@link Z_SYNC_FLUSH} to force the decoder
      * to emit all currently available output — handy when you need to decode
      * data frame-by-frame from a long-running stream.
      *
      * On failure, calls {@link Inflate.onEnd} with the error code and returns false.
      *
      * Once the stream has ended (a compressed stream may end before your data
      * does), further `push` calls are no-ops and return whether the decode
      * finished successfully. The final outcome is in {@link Inflate.result},
      * {@link Inflate.err} and {@link Inflate.msg}.
      *
      * @param flush_mode 0..6 for corresponding {@link Z_NO_FLUSH}..{@link Z_TREES}
      *   flush modes. See constants. Skipped or `false` means {@link Z_NO_FLUSH},
      *   `true` means {@link Z_FINISH}.
      *
      * @example
      * ```javascript
      * push(chunk, false) // push one of data chunks
      * ...
      * push(chunk, true)  // push last chunk
      * ```
      */
      push(data, flush_mode = false) {
        const strm = this.strm;
        const chunkSize = this.options.chunkSize;
        let status;
        let _flush_mode;
        let last_avail_out;
        if (this.ended) return this.err === 0;
        if (typeof flush_mode === "number") _flush_mode = flush_mode;
        else _flush_mode = flush_mode === true ? 4 : 0;
        if (toString.call(data) === "[object ArrayBuffer]") strm.input = new Uint8Array(data);
        else strm.input = data;
        strm.next_in = 0;
        strm.avail_in = strm.input.length;
        if (!this.started) {
          this.started = true;
          this.onStart(strm);
        }
        for (; ; ) {
          if (strm.avail_out === 0) {
            strm.output = new Uint8Array(chunkSize);
            strm.next_out = 0;
            strm.avail_out = chunkSize;
          }
          status = inflate$1(strm, _flush_mode);
          if (status === 2) {
            const dictionary = this.options.dictionary;
            if (dictionary.length) {
              status = inflateSetDictionary(strm, dictionary);
              if (status === 0) status = inflate$1(strm, _flush_mode);
              else if (status === -3) status = 2;
            }
          }
          while (strm.avail_in > 0 && status === 1 && strm.state.wrap & 2 && strm.state.flags !== 0 && strm.input[strm.next_in] !== 0) {
            inflateReset(strm);
            status = inflate$1(strm, _flush_mode);
          }
          if (status === -2 || status === -3 || status === 2 || status === -4) break;
          last_avail_out = strm.avail_out;
          if (strm.next_out) {
            if (strm.avail_out === 0 || status === 1 || _flush_mode > 0) {
              this.onData(strm.output.length === strm.next_out ? strm.output : strm.output.subarray(0, strm.next_out));
              strm.avail_out = 0;
              strm.next_out = 0;
            }
          }
          if ((status === 0 || status === -5) && last_avail_out === 0) continue;
          if (status === 1) {
            status = inflateEnd(this.strm);
            break;
          }
          if (strm.avail_in === 0) {
            if (_flush_mode === 4) {
              status = inflateEnd(this.strm);
              if (status === 0) status = -5;
              break;
            }
            return true;
          }
        }
        this.err = status;
        this.msg = strm.msg || messages_default[status];
        this.ended = true;
        this.onEnd(status);
        return status === 0;
      }
      /**
      * Called once before the first low-level inflate call.
      *
      * Override this handler to attach low-level inflate state, for example to read
      * gzip header metadata:
      *
      * ```javascript
      * import { Inflate, GZheader, zlibInflateGetHeader } from 'pako'
      *
      * const inflator = new Inflate()
      *
      * inflator.onStart = function (strm) {
      *   this.header = new GZheader()
      *   zlibInflateGetHeader(strm, this.header)
      * }
      *
      * inflator.push(data, true)
      * console.log(inflator.header.name)
      * ```
      */
      onStart(strm) {
      }
      /**
      * By default, stores data blocks in the {@link Inflate.chunks} property and glues
      * them in {@link Inflate.onEnd}. Override this handler if you need another behaviour.
      *
      * @param chunk output data.
      */
      onData(chunk) {
        this.chunks.push(chunk);
      }
      /**
      * Called after you tell inflate that the input stream is
      * complete ({@link Z_FINISH}). By default, joins the collected {@link Inflate.chunks},
      * frees memory and fills the {@link Inflate.result} property.
      *
      * @param status inflate status. {@link Z_OK} on success, other if not.
      */
      onEnd(status) {
        if (status === 0) this.result = flattenChunks(this.chunks);
        this.chunks = [];
      }
    };
    function inflate(input, options = {}) {
      const inflator = new Inflate(options);
      inflator.push(input, true);
      if (inflator.err) throw new Error(inflator.msg);
      const result = inflator.result;
      return options.toText ? new TextDecoder().decode(result) : result;
    }
    function inflateRaw(input, options = {}) {
      return inflate(input, _objectSpread2(_objectSpread2({}, options), {}, { raw: true }));
    }
    exports2.Deflate = Deflate;
    exports2.GZheader = GZheader;
    exports2.Inflate = Inflate;
    exports2.ZStream = ZStream;
    exports2.Z_BLOCK = Z_BLOCK;
    exports2.Z_BUF_ERROR = Z_BUF_ERROR;
    exports2.Z_DATA_ERROR = Z_DATA_ERROR;
    exports2.Z_DEFAULT_STRATEGY = Z_DEFAULT_STRATEGY;
    exports2.Z_ERRNO = Z_ERRNO;
    exports2.Z_FILTERED = Z_FILTERED;
    exports2.Z_FINISH = Z_FINISH;
    exports2.Z_FIXED = Z_FIXED;
    exports2.Z_FULL_FLUSH = Z_FULL_FLUSH;
    exports2.Z_HUFFMAN_ONLY = Z_HUFFMAN_ONLY;
    exports2.Z_MEM_ERROR = Z_MEM_ERROR;
    exports2.Z_NEED_DICT = Z_NEED_DICT;
    exports2.Z_NO_FLUSH = Z_NO_FLUSH;
    exports2.Z_OK = Z_OK;
    exports2.Z_PARTIAL_FLUSH = Z_PARTIAL_FLUSH;
    exports2.Z_RLE = Z_RLE;
    exports2.Z_STREAM_END = Z_STREAM_END;
    exports2.Z_STREAM_ERROR = Z_STREAM_ERROR;
    exports2.Z_SYNC_FLUSH = Z_SYNC_FLUSH;
    exports2.Z_TREES = Z_TREES;
    exports2.deflate = deflate;
    exports2.deflateRaw = deflateRaw;
    exports2.gzip = gzip;
    exports2.inflate = inflate;
    exports2.inflateRaw = inflateRaw;
    exports2.ungzip = inflate;
    exports2.zlibDeflate = deflate$1;
    exports2.zlibDeflateEnd = deflateEnd;
    exports2.zlibDeflateInit = deflateInit;
    exports2.zlibDeflateInit2 = deflateInit2;
    exports2.zlibDeflateReset = deflateReset;
    exports2.zlibDeflateResetKeep = deflateResetKeep;
    exports2.zlibDeflateSetDictionary = deflateSetDictionary;
    exports2.zlibDeflateSetHeader = deflateSetHeader;
    exports2.zlibInflate = inflate$1;
    exports2.zlibInflateEnd = inflateEnd;
    exports2.zlibInflateGetHeader = inflateGetHeader;
    exports2.zlibInflateInit = inflateInit;
    exports2.zlibInflateInit2 = inflateInit2;
    exports2.zlibInflateReset = inflateReset;
    exports2.zlibInflateReset2 = inflateReset2;
    exports2.zlibInflateResetKeep = inflateResetKeep;
    exports2.zlibInflateSetDictionary = inflateSetDictionary;
  }
});

// src/core.js
var require_core = __commonJS({
  "src/core.js"(exports2, module2) {
    var { Parser, SaveEntity, SaveComponent } = require_build();
    var pako = require_pako_cjs();
    function parseCbp2(bytes) {
      let u8 = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes);
      const text = new TextDecoder().decode(u8[0] === 123 ? u8 : pako.inflate(u8));
      const j = JSON.parse(text);
      if (!j || !Array.isArray(j.data)) throw new Error('Keine g\xFCltige .cbp-Datei (Feld "data" fehlt).');
      return j;
    }
    var EXTRA_RECIPES = {
      Recipe_ConveyorMonitor_C: [["Desc_IronPlateReinforced_C", 4], ["Desc_QuartzCrystal_C", 10], ["Desc_CrystalOscillator_C", 1]],
      Recipe_PipelineJunction_T_C: [["Desc_CopperSheet_C", 5]],
      Recipe_HyperTubeTJunction_C: [["Desc_SteelPipe_C", 2], ["Desc_CopperSheet_C", 5]]
      // Hypertube Branch
    };
    var FS_FIND = (u8, needle, from) => {
      const n0 = needle[0];
      let i = from;
      for (; ; ) {
        i = u8.indexOf(n0, i);
        if (i < 0 || i + needle.length > u8.length) return -1;
        let k = 1;
        while (k < needle.length && u8[i + k] === needle[k]) k++;
        if (k === needle.length) return i;
        i++;
      }
    };
    var asciiBytes = (str) => Uint8Array.from(str, (c) => c.charCodeAt(0));
    function scanPathArray(u8, marker, prefix, mustContain) {
      const m = asciiBytes(marker + "\0");
      const pre = asciiBytes(prefix);
      const dv = new DataView(u8.buffer, u8.byteOffset, u8.byteLength);
      let from = 0;
      const best = [];
      for (; ; ) {
        const p = FS_FIND(u8, m, from);
        if (p < 0) break;
        from = p + m.length;
        const found = [];
        let pos2 = from, lastEnd = from;
        const limit = Math.min(u8.length, from + 4e6);
        while (pos2 < limit) {
          const q = FS_FIND(u8, pre, pos2);
          if (q < 0 || q > limit) break;
          if (found.length && q - lastEnd > 64) break;
          if (!found.length && q - from > 600) break;
          const len = dv.getInt32(q - 4, true);
          let ok = len > 1 && len < 400 && q + len <= u8.length && u8[q + len - 1] === 0;
          if (ok) {
            let str = "";
            for (let i = 0; i < len - 1; i++) str += String.fromCharCode(u8[q + i]);
            if (str.includes(mustContain)) found.push(str);
            lastEnd = q + len;
            pos2 = lastEnd;
          } else pos2 = q + 1;
        }
        if (found.length > best.length) {
          best.length = 0;
          best.push(...found);
        }
      }
      return best;
    }
    function readUnlockedRecipes2(savBytes) {
      const buf = savBytes instanceof ArrayBuffer ? savBytes : savBytes.buffer.slice(savBytes.byteOffset, savBytes.byteOffset + savBytes.byteLength);
      const STOP = { stop: true };
      let body = null;
      try {
        Parser.ParseSave("save", buf, { throwErrors: false, onDecompressedSaveBody: (b) => {
          body = b;
          throw STOP;
        } });
      } catch (e) {
        if (e !== STOP) throw e;
      }
      if (!body) throw new Error("Spielstand konnte nicht entpackt werden.");
      const recipes2 = scanPathArray(new Uint8Array(body), "mAvailableRecipes", "/Game/", "Recipe_");
      if (!recipes2.length) throw new Error("Keine freigeschalteten Rezepte im Spielstand gefunden (mAvailableRecipes).");
      return [...new Set(recipes2)];
    }
    var B = "/Game/FactoryGame/Buildable/Factory/";
    var R = "/Game/FactoryGame/Recipes/Buildings/";
    var tierSeries = (label, folder, file, n) => ({
      label,
      tiers: Array.from({ length: n }, (_, i) => ({
        name: "Mk" + (i + 1),
        cls: `${B}${folder}Mk${i + 1}/Build_${file}Mk${i + 1}.Build_${file}Mk${i + 1}_C`,
        recipe: `${R}Recipe_${file}Mk${i + 1}.Recipe_${file}Mk${i + 1}_C`
      }))
    });
    var FAMILIES = [
      tierSeries("F\xF6rderband", "ConveyorBelt", "ConveyorBelt", 6),
      tierSeries("Lift", "ConveyorLift", "ConveyorLift", 6),
      { label: "Rohrleitung", tiers: [
        { name: "Mk1", cls: `${B}Pipeline/Build_Pipeline.Build_Pipeline_C`, recipe: `${R}Recipe_Pipeline.Recipe_Pipeline_C` },
        { name: "Mk2", cls: `${B}PipelineMk2/Build_PipelineMK2.Build_PipelineMK2_C`, recipe: `${R}Recipe_PipelineMK2.Recipe_PipelineMK2_C` }
      ] }
    ];
    function applyDowngrade(cbp, availableList) {
      const avail = new Set(availableList);
      const clsIndex = /* @__PURE__ */ new Map();
      for (const fam of FAMILIES) fam.tiers.forEach((t, idx) => clsIndex.set(t.cls, { fam, idx }));
      const replaced = /* @__PURE__ */ new Map();
      const unavailable = /* @__PURE__ */ new Map();
      const recipeOf = (p) => {
        const x = (p.properties || []).find((q) => q.name === "mBuiltWithRecipe");
        return x && x.value ? x.value.pathName : null;
      };
      for (const e of cbp.data) {
        const p = e.parent;
        const hit = clsIndex.get(p.className);
        const rec = recipeOf(p);
        if (hit) {
          const { fam, idx } = hit;
          const own = fam.tiers[idx];
          if (avail.has(own.recipe) || avail.has(rec)) continue;
          let t = idx - 1;
          while (t > 0 && !avail.has(fam.tiers[t].recipe)) t--;
          if (t < 0) {
            unavailable.set(p.className.split(".").pop(), (unavailable.get(p.className.split(".").pop()) || 0) + 1);
            continue;
          }
          const to = fam.tiers[t];
          p.className = to.cls;
          const rp = (p.properties || []).find((q) => q.name === "mBuiltWithRecipe");
          if (rp && rp.value) rp.value.pathName = to.recipe;
          const key = `${fam.label} ${own.name} \u2192 ${to.name}`;
          replaced.set(key, (replaced.get(key) || 0) + 1);
        } else if (rec && !avail.has(rec)) {
          const n = p.className.split(".").pop();
          unavailable.set(n, (unavailable.get(n) || 0) + 1);
        }
      }
      return {
        replaced: [...replaced.entries()].map(([what, count]) => ({ what, count })),
        unavailable: [...unavailable.entries()].map(([cls, count]) => ({ cls, count })).sort((a, b) => b.count - a.count)
      };
    }
    function convertCbp2(cbp, opts, recipesData) {
      opts = opts || {};
      recipesData = { ...EXTRA_RECIPES, ...recipesData };
      let downgradeInfo = null;
      if (opts.availableRecipes && opts.availableRecipes.length && opts.downgrade !== false) downgradeInfo = applyDowngrade(cbp, opts.availableRecipes);
      const NO_PROXY = !opts.keepProxy, NO_RAIL = !opts.keepRail, ONLY_LB = false, NO_LB = false, LB_ENTITY = true;
      const report = { removed: [], clearedRefs: 0, strippedStacks: 0, kept: 0, unsupported: /* @__PURE__ */ new Set() };
      const unsup = (what) => {
        report.unsupported.add(what);
      };
      const REMOVE_CLASSES = /* @__PURE__ */ new Set([
        "Build_MinerMk3_C",
        "Build_MinerMk2_C",
        "Build_MinerMk1_C",
        "Build_WaterPump_C",
        "Build_OilPump_C",
        "Build_FrackingSmasher_C",
        "Build_FrackingExtractor_C",
        "Build_GeneratorGeoThermal_C"
      ]);
      const ALWAYS_REMOVE = /* @__PURE__ */ new Set(["Build_TradingPost_C", "Build_SpaceElevator_C", "BP_DroneTransport_C"]);
      const ROOT = "Persistent_Level";
      const EMPTY_REF = () => ({ levelName: "", pathName: "" });
      const shortClass = (c) => c.split(".").pop();
      const ref = (v) => v && v.pathName !== void 0 ? { levelName: v.levelName || "", pathName: v.pathName } : EMPTY_REF();
      const vec3 = (a) => ({ x: a[0], y: a[1], z: a[2] });
      const vec4 = (a) => ({ x: a[0], y: a[1], z: a[2], w: a[3] });
      const convNodes = (nodes) => (nodes || []).map((n) => ({ name: n.name, children: convNodes(n.nodes) }));
      function listToMap(list) {
        const map = {};
        for (const p of list) {
          if (map[p.name] === void 0) map[p.name] = p;
          else {
            if (!Array.isArray(map[p.name])) map[p.name] = [map[p.name]];
            map[p.name].push(p);
          }
        }
        return map;
      }
      let currentObjName = "";
      let stripItems = true;
      function convStructValue(sub, v, ctxName) {
        switch (sub) {
          case "Vector":
            return vec3([v.values.x, v.values.y, v.values.z].map(Number));
          case "Quat": {
            const q = v.values;
            return { x: q.a, y: q.b, z: q.c, w: q.d };
          }
          case "Box":
            return { min: v.min, max: v.max, isValid: !!v.isValid };
          case "PlayerInfoHandle":
            return { serviceProvider: v.serviceProvider, playerInfoTableIndex: v.playerInfoTableIndex };
          case "InventoryItem": {
            return {
              itemReference: stripItems ? EMPTY_REF() : ref(v.itemName),
              itemState: { hasValidStruct: false }
            };
          }
          case "Vector2D": {
            const q = v.values || v;
            return { x: Number(q.x), y: Number(q.y) };
          }
          case "Rotator": {
            const q = v.values || v;
            return { x: Number(q.x ?? q.pitch ?? 0), y: Number(q.y ?? q.yaw ?? 0), z: Number(q.z ?? q.roll ?? 0) };
          }
          case "Vector4":
          case "Vector4D": {
            const q = v.values || v;
            return { x: q.x ?? q.a, y: q.y ?? q.b, z: q.z ?? q.c, w: q.w ?? q.d };
          }
          case "LinearColor":
          case "Color": {
            const q = v.values || v;
            return { r: q.r ?? q.R ?? 0, g: q.g ?? q.G ?? 0, b: q.b ?? q.B ?? 0, a: q.a ?? q.A ?? 1 };
          }
          case "IntPoint": {
            const q = v.values || v;
            if (typeof q === "object" && q.x !== void 0) return BigInt(q.x >>> 0) | BigInt(q.y >>> 0) << 32n;
            unsup("Struct:IntPoint");
            return 0n;
          }
          case "FluidBox":
            return { value: 0 };
          // blueprints carry no fluid
          default: {
            if (!Array.isArray(v.values)) {
              unsup("Struct:" + sub);
              return { type: sub, properties: {} };
            }
            return { type: sub, properties: listToMap(v.values.map((q) => convProp(q))) };
          }
        }
      }
      function convProp(p) {
        const out2 = { name: p.name };
        const nodes = convNodes(p.typeNameNodes);
        const withIndex = () => {
          if (p.index) {
            out2.index = p.index;
            out2.flags = (out2.flags || 0) | 1;
          }
          return out2;
        };
        switch (p.type) {
          case "Float":
            out2.type = "FloatProperty";
            out2.propertyTagType = { name: "FloatProperty", children: [] };
            out2.value = p.value;
            return withIndex();
          case "Int":
            out2.type = "IntProperty";
            out2.propertyTagType = { name: "IntProperty", children: [] };
            out2.value = p.value;
            return withIndex();
          case "Bool":
            out2.type = "BoolProperty";
            out2.propertyTagType = { name: "BoolProperty", children: [] };
            out2.value = !!p.value;
            out2.flags = p.value ? 16 : 0;
            return withIndex();
          case "Byte":
            out2.type = "ByteProperty";
            out2.propertyTagType = { name: "ByteProperty", children: nodes };
            out2.value = { type: p.value.enumName, value: p.value.value };
            return withIndex();
          case "Object":
            out2.type = "ObjectProperty";
            out2.propertyTagType = { name: "ObjectProperty", children: [] };
            out2.value = ref(p.value);
            return withIndex();
          case "Text":
            out2.type = "TextProperty";
            out2.propertyTagType = { name: "TextProperty", children: [] };
            out2.value = { flags: p.flags, historyType: p.historyType > 127 ? p.historyType - 256 : p.historyType, hasCultureInvariantString: !!p.hasCultureInvariantString, value: p.value };
            return withIndex();
          case "Enum":
            out2.type = "EnumProperty";
            out2.propertyTagType = { name: "EnumProperty", children: nodes };
            out2.value = { name: p.value.name, value: p.value.value };
            return withIndex();
          case "Struct": {
            out2.type = "StructProperty";
            out2.propertyTagType = { name: "StructProperty", children: nodes };
            const sub = p.value.type;
            out2.value = convStructValue(sub, p.value, p.name);
            return withIndex();
          }
          case "Array": {
            out2.type = "ArrayProperty";
            out2.propertyTagType = { name: "ArrayProperty", children: nodes };
            const v = p.value;
            switch (v.type) {
              case "Object":
                out2.values = v.values.map(ref);
                break;
              case "Int":
                out2.values = v.values.slice();
                break;
              case "Float":
                out2.values = v.values.slice();
                break;
              case "Enum":
                out2.values = v.values.map((x) => x.name);
                break;
              case "Struct": {
                const sub = nodes[0].children[0].name;
                out2.values = v.values.map((item) => {
                  if (sub === "InventoryStack" && stripItems) {
                    report.strippedStacks++;
                    const props = item.map((q) => {
                      if (q.name === "NumItems" && q.type === "Int") return { ...q, value: 0 };
                      return q;
                    });
                    return { type: sub, properties: listToMap(props.map(convProp)) };
                  }
                  return { type: sub, properties: listToMap(item.map(convProp)) };
                });
                break;
              }
              case "Str":
              case "Name":
                out2.values = v.values.map(String);
                break;
              case "Byte":
                out2.values = v.values.map((x) => typeof x === "object" ? x.value : x);
                break;
              case "Bool":
                out2.values = v.values.map((x) => !!x);
                break;
              case "Double":
                out2.values = v.values.slice();
                break;
              default:
                unsup("Array:" + v.type + " (" + p.name + ")");
                out2.values = [];
                break;
            }
            return withIndex();
          }
          case "SoftObject":
            out2.type = "SoftObjectProperty";
            out2.propertyTagType = { name: "SoftObjectProperty", children: [] };
            out2.value = { pathName: p.value.pathName || "", instanceName: typeof p.value.subPathString === "string" ? p.value.subPathString : "", subPathString: typeof p.value.subPathString === "number" ? p.value.subPathString : 0 };
            return withIndex();
          case "Map": {
            out2.type = "MapProperty";
            out2.propertyTagType = { name: "MapProperty", children: nodes };
            const v = p.value;
            const conv = (t, x) => {
              switch (t) {
                case "Object":
                  return ref(x);
                case "Str":
                case "Name":
                  return String(x);
                case "Int":
                  return x;
                case "Int64":
                  return String(x);
                case "Byte":
                  return typeof x === "object" && x !== null ? x.value : x;
                case "Enum":
                  return typeof x === "object" && x !== null ? x.name : x;
                default:
                  unsup("Map:" + t + " (" + p.name + ")");
                  return 0;
              }
            };
            out2.numElementsToRemove = 0;
            out2.values = (v.values || []).map((e) => [conv(v.keyType, e.keyMap), conv(v.valueType, e.valueMap)]);
            return withIndex();
          }
          case "Str":
          case "Name":
            out2.type = p.type + "Property";
            out2.propertyTagType = { name: p.type + "Property", children: [] };
            out2.value = String(p.value);
            return withIndex();
          case "Int64":
          case "UInt64":
          case "Uint64":
            out2.type = (p.type === "Int64" ? "Int64" : "Uint64") + "Property";
            out2.propertyTagType = { name: out2.type, children: [] };
            out2.value = String(p.value);
            return withIndex();
          case "UInt32":
          case "Uint32":
            out2.type = "Uint32Property";
            out2.propertyTagType = { name: "Uint32Property", children: [] };
            out2.value = p.value;
            return withIndex();
          case "Int8":
            out2.type = "Int8Property";
            out2.propertyTagType = { name: "Int8Property", children: [] };
            out2.value = p.value;
            return withIndex();
          case "Uint8":
          case "UInt8":
            out2.type = "Uint8Property";
            out2.propertyTagType = { name: "Uint8Property", children: [] };
            out2.value = p.value;
            return withIndex();
          case "Double":
            out2.type = "DoubleProperty";
            out2.propertyTagType = { name: "DoubleProperty", children: [] };
            out2.value = p.value;
            return withIndex();
          default:
            unsup("Property:" + p.type + " (" + p.name + ")");
            out2.type = "IntProperty";
            out2.propertyTagType = { name: "IntProperty", children: [] };
            out2.value = 0;
            return out2;
        }
      }
      function convProperties(list) {
        return listToMap(list.map(convProp));
      }
      const data = cbp.data;
      const isLB = (e) => e.parent.customizationData !== void 0;
      const removedNames = /* @__PURE__ */ new Set();
      for (const e of data) {
        if (isLB(e)) continue;
        const sc = shortClass(e.parent.className);
        const drop = opts.removeMiner !== false && REMOVE_CLASSES.has(sc) || ALWAYS_REMOVE.has(sc) || NO_PROXY && sc === "FGBlueprintProxy" || NO_RAIL && /Railroad|Train/.test(sc) || ONLY_LB;
        if (drop) {
          removedNames.add(e.parent.pathName);
          for (const c of e.children || []) removedNames.add(c.pathName);
          if (!/FGBlueprintProxy/.test(sc)) report.removed.push(sc + " " + e.parent.pathName);
        }
      }
      let changed = true;
      while (changed) {
        changed = false;
        for (const e of data) {
          if (isLB(e) || removedNames.has(e.parent.pathName)) continue;
          if (!/Build_PowerLine\./.test(e.parent.className)) continue;
          const ex = e.parent.extra || {};
          const hit = (n) => n && [...removedNames].some((r2) => n === r2 || n.startsWith(r2 + "."));
          if (hit(ex.source && ex.source.pathName) || hit(ex.target && ex.target.pathName)) {
            removedNames.add(e.parent.pathName);
            report.removed.push("Build_PowerLine_C " + e.parent.pathName + " (connected to removed machine)");
            changed = true;
          }
        }
      }
      const keptNames = /* @__PURE__ */ new Set();
      for (const e of data) {
        if (isLB(e)) continue;
        if (removedNames.has(e.parent.pathName)) continue;
        keptNames.add(e.parent.pathName);
        for (const c of e.children || []) keptNames.add(c.pathName);
      }
      const isPositionless = (p) => p.transform.translation.every((n) => n === 0) && !/^(Build_|BP_)/.test(shortClass(p.className));
      const allT = [];
      for (const e of data) {
        if (!isLB(e) && removedNames.has(e.parent.pathName)) continue;
        const t = e.parent.transform.translation;
        if (isPositionless(e.parent)) continue;
        allT.push(t);
      }
      const minX = Math.min(...allT.map((t) => t[0])), maxX = Math.max(...allT.map((t) => t[0]));
      const minY = Math.min(...allT.map((t) => t[1])), maxY = Math.max(...allT.map((t) => t[1]));
      const minZ = Math.min(...allT.map((t) => t[2])), maxZ = Math.max(...allT.map((t) => t[2]));
      const ORIGIN = { x: Math.round((minX + maxX) / 2 / 100) * 100, y: Math.round((minY + maxY) / 2 / 100) * 100, z: Math.floor(minZ / 100) * 100 };
      const shift = (t) => [t[0] - ORIGIN.x, t[1] - ORIGIN.y, t[2] - ORIGIN.z];
      const shiftV = (v) => ({ x: v.x - ORIGIN.x, y: v.y - ORIGIN.y, z: v.z - ORIGIN.z });
      const objects = [];
      const recipeCount = /* @__PURE__ */ new Map();
      const bump = (path, n = 1) => {
        if (path) recipeCount.set(path, (recipeCount.get(path) || 0) + n);
      };
      function transformOf(parent) {
        const t = shift(parent.transform.translation);
        return {
          rotation: vec4(parent.transform.rotation),
          translation: vec3(t),
          scale3d: { x: 1, y: 1, z: 1 }
        };
      }
      function clearDangling(propsMap, owner) {
        const visit = (v) => {
          if (Array.isArray(v)) {
            v.forEach(visit);
            return;
          }
          if (!v || typeof v !== "object") return;
          if (v.propertyTagType && v.type === "ObjectProperty" && v.value && typeof v.value.pathName === "string") {
            const pn = v.value.pathName;
            if (pn.startsWith(ROOT + ":") && !keptNames.has(pn)) {
              v.value = EMPTY_REF();
              report.clearedRefs++;
            }
          }
          if (v.type === "ArrayProperty" && v.propertyTagType.children[0].name === "ObjectProperty") {
            const before = v.values.length;
            v.values = v.values.filter((r2) => !(typeof r2.pathName === "string" && r2.pathName.startsWith(ROOT + ":") && !keptNames.has(r2.pathName)));
            report.clearedRefs += before - v.values.length;
          }
          for (const k of Object.keys(v)) if (k !== "propertyTagType") visit(v[k]);
        };
        visit(propsMap);
      }
      function shiftWires(propsMap) {
        const wi = propsMap["mWireInstances"];
        if (!wi) return;
        for (const inst of wi.values) {
          const locs = inst.properties["Locations"];
          for (const l of Array.isArray(locs) ? locs : [locs]) l.value = shiftV(l.value);
        }
      }
      const lbGroups = /* @__PURE__ */ new Map();
      for (const e of data) {
        const p = e.parent;
        const cls = shortClass(p.className);
        if (isLB(e)) {
          if (NO_LB) continue;
          currentObjName = p.pathName;
          const recipeProp = (p.properties || []).find((x) => x.name === "mBuiltWithRecipe");
          const recipe = recipeProp ? ref(recipeProp.value) : EMPTY_REF();
          bump(recipe.pathName);
          const cd = p.customizationData || {};
          const inst = {
            transform: transformOf(p),
            primaryColor: { r: 0.9490196, g: 0.3647059, b: 0, a: 1 },
            secondaryColor: { r: 0.25, g: 0.3, b: 0.5, a: 1 },
            usedSwatchSlot: ref(cd.SwatchDesc),
            usedPattern: EMPTY_REF(),
            usedMaterial: EMPTY_REF(),
            usedSkin: EMPTY_REF(),
            usedPaintFinish: ref(cd.PaintFinish),
            patternRotation: 0,
            usedRecipe: recipe,
            blueprintProxy: EMPTY_REF(),
            instanceSpecificData: { hasValidStruct: false },
            builtBy: { serviceProvider: p.serviceProvider ?? 0, playerInfoTableIndex: p.playerInfoTableIndex ?? 0 }
          };
          if (LB_ENTITY) {
            const nm = ROOT + ":PersistentLevel." + cls + "_" + p.pathName.split("_").pop();
            const le = new SaveEntity(p.className, ROOT, nm, "", true);
            le.flags = 8;
            le.needTransform = true;
            le.wasPlacedInLevel = false;
            le.transform = inst.transform;
            le.parentObject = { levelName: "", pathName: ROOT + ":PersistentLevel.BuildableSubsystem" };
            le.components = [];
            const nd = (n) => ({ name: n, children: [] });
            const objp = (name2, r2) => ({ name: name2, type: "ObjectProperty", propertyTagType: nd("ObjectProperty"), value: r2 });
            const cdProps = {};
            if (cd.SwatchDesc) cdProps.SwatchDesc = objp("SwatchDesc", ref(cd.SwatchDesc));
            le.properties = {
              BuiltBy: { name: "BuiltBy", type: "StructProperty", propertyTagType: { name: "StructProperty", children: [{ name: "PlayerInfoHandle", children: [{ name: "/Script/FactoryGame", children: [] }] }] }, value: inst.builtBy },
              mCustomizationData: { name: "mCustomizationData", type: "StructProperty", propertyTagType: { name: "StructProperty", children: [{ name: "FactoryCustomizationData", children: [{ name: "/Script/FactoryGame", children: [] }] }] }, value: { type: "FactoryCustomizationData", properties: { ...cdProps, ...cd.PaintFinish ? { PaintFinish: objp("PaintFinish", ref(cd.PaintFinish)) } : {} } } },
              mBuiltWithRecipe: objp("mBuiltWithRecipe", recipe)
            };
            le.specialProperties = { type: "EmptySpecialProperties" };
            objects.push(le);
            continue;
          }
          if (!lbGroups.has(p.className)) lbGroups.set(p.className, []);
          lbGroups.get(p.className).push(inst);
          continue;
        }
        if (removedNames.has(p.pathName)) continue;
        currentObjName = p.pathName;
        const ent = new SaveEntity(p.className, ROOT, p.pathName, "", true);
        ent.flags = p.objectFlags ?? 8;
        ent.needTransform = true;
        ent.transform = transformOf(p);
        if (isPositionless(p)) ent.transform.translation = { x: 0, y: 0, z: 0 };
        ent.wasPlacedInLevel = false;
        ent.parentObject = p.entity && p.entity.pathName ? ref(p.entity) : EMPTY_REF();
        ent.components = (e.children || []).map((c) => ({ levelName: "", pathName: c.pathName }));
        ent.properties = convProperties(p.properties || []);
        if (NO_PROXY) delete ent.properties["mBlueprintProxy"];
        if (ent.properties["mBuiltWithRecipe"]) bump(ent.properties["mBuiltWithRecipe"].value.pathName);
        if (/Build_ConveyorBelt|Build_ConveyorLift/.test(p.className) && !/Attachment/.test(p.className)) {
          ent.specialProperties = { type: "ConveyorSpecialProperties" };
        } else if (/Build_PowerLine\./.test(p.className)) {
          const ex = p.extra || {};
          ent.specialProperties = { type: "PowerLineSpecialProperties", source: ref(ex.source), target: ref(ex.target) };
          if (!keptNames.has(ent.specialProperties.source.pathName)) ent.specialProperties.source = EMPTY_REF();
          if (!keptNames.has(ent.specialProperties.target.pathName)) ent.specialProperties.target = EMPTY_REF();
        } else {
          ent.specialProperties = { type: "EmptySpecialProperties" };
        }
        shiftWires(ent.properties);
        clearDangling(ent.properties, p.pathName);
        objects.push(ent);
        for (const c of e.children || []) {
          currentObjName = c.pathName;
          const comp = new SaveComponent(c.className, ROOT, c.pathName, c.outerPathName);
          comp.flags = c.objectFlags ?? 0;
          stripItems = !/InventoryPotential$/.test(c.pathName);
          comp.properties = convProperties(c.properties || []);
          stripItems = true;
          comp.specialProperties = { type: "EmptySpecialProperties" };
          clearDangling(comp.properties, c.pathName);
          objects.push(comp);
        }
      }
      if (lbGroups.size) {
        const lw = new SaveEntity("/Script/FactoryGame.FGLightweightBuildableSubsystem", ROOT, ROOT + ":PersistentLevel.LightweightBuildableSubsystem", "", false);
        lw.flags = 8;
        lw.needTransform = false;
        lw.wasPlacedInLevel = false;
        lw.parentObject = EMPTY_REF();
        lw.components = [];
        lw.properties = {};
        lw.specialProperties = {
          type: "BuildableSubsystemSpecialProperties",
          currentLightweightVersion: 4,
          buildables: [...lbGroups.entries()].map(([cls, instances]) => ({
            typeReference: { levelName: "", pathName: cls },
            instances
          }))
        };
        objects.push(lw);
      }
      const wX = maxX - minX, wY = maxY - minY, wZ = maxZ - minZ;
      const dim = { x: Math.max(4, Math.ceil((wX + 800) / 800)), y: Math.max(4, Math.ceil((wY + 800) / 800)), z: Math.max(4, Math.ceil((wZ + 800) / 800)) };
      const ITEM_PATH_OVERRIDES = { Desc_WAT2_C: "/Game/FactoryGame/Prototype/WAT/Desc_WAT2.Desc_WAT2_C" };
      const ITEM_UNVERIFIED = /* @__PURE__ */ new Set(["Desc_FicsiteMesh_C", "Desc_TimeCrystal_C"]);
      const itemPath = (cls) => {
        if (ITEM_PATH_OVERRIDES[cls]) return ITEM_PATH_OVERRIDES[cls];
        const n = cls.replace(/^Desc_/, "").replace(/_C$/, "");
        return `/Game/FactoryGame/Resource/Parts/${n}/Desc_${n}.Desc_${n}_C`;
      };
      const RECIPE_ALIAS = { Recipe_ConveyorAttachmentSplitterLift_C: "Recipe_ConveyorAttachmentSplitter_C", Recipe_ConveyorAttachmentMergerLift_C: "Recipe_ConveyorAttachmentMerger_C" };
      const costs = /* @__PURE__ */ new Map();
      const unknownRecipes = [];
      for (const [rpath, n] of recipeCount) {
        const cls = rpath.split(".").pop();
        const r2 = recipesData[cls] || recipesData[RECIPE_ALIAS[cls]];
        if (!r2) {
          unknownRecipes.push(cls);
          continue;
        }
        for (const [item, amount] of r2) costs.set(item, (costs.get(item) || 0) + amount * n);
      }
      const blueprint = {
        name: opts.name || "Blueprint",
        compressionInfo: { compressionAlgorithm: 3, chunkHeaderVersion: 572662306, packageFileTag: 2653586369, maxUncompressedChunkContentSize: 131072 },
        header: {
          headerVersion: 2,
          saveVersion: cbp.saveVersion,
          buildVersion: cbp.buildVersion,
          designerDimension: dim,
          itemCosts: [...costs.entries()].filter(([c]) => !ITEM_UNVERIFIED.has(c)).map(([cls, n]) => [{ levelName: "", pathName: itemPath(cls) }, n]),
          recipeReferences: [...recipeCount.keys()].map((p) => ({ levelName: "", pathName: p })),
          objectVersionData: {
            saveObjectVersionDataVersion: 1,
            packageFileVersion: { ue4Version: 522, ue5Version: 1012 },
            licenceVersion: 0,
            engineVersion: { major: 5, minor: 5, patch: 0, changelist: 0, branch: "++UE5+Release-5.5-CSS" },
            customVersionContainer: { versions: [] }
          }
        },
        config: {
          configVersion: 6,
          description: opts.description || "",
          color: { r: 0.9490196, g: 0.3647059, b: 0, a: 1 },
          iconID: 0,
          referencedIconLibrary: "",
          iconLibraryType: "",
          lastEditedBy: { serviceProvider: 0, playerInfoTableIndex: 0 }
        },
        objects
      };
      let stray = 0;
      const scanV = (v) => {
        if (Array.isArray(v)) {
          v.forEach(scanV);
          return;
        }
        if (!v || typeof v !== "object") return;
        if (typeof v.x === "number" && typeof v.y === "number" && typeof v.z === "number" && (Math.abs(v.x) > 3e4 || Math.abs(v.y) > 3e4)) stray++;
        for (const k of Object.keys(v)) if (k !== "propertyTagType") scanV(v[k]);
      };
      for (const o of objects) {
        scanV(o.properties);
        if (o.transform) scanV(o.transform);
      }
      report.stray = stray;
      if (report.unsupported.size) {
        throw new Error("Nicht unterst\xFCtzte Typen in der .cbp: " + [...report.unsupported].join("; ") + ". Bitte melden.");
      }
      let hdr;
      const chunks = [];
      const summary = Parser.WriteBlueprintFiles(blueprint, (h) => {
        hdr = h;
      }, (c) => chunks.push(c));
      const parts = [hdr, ...chunks].map((c) => new Uint8Array(c));
      const sbp = new Uint8Array(parts.reduce((a, c) => a + c.length, 0));
      let off = 0;
      for (const c of parts) {
        sbp.set(c, off);
        off += c.length;
      }
      const sbpcfg = new Uint8Array(summary.configFileBinary);
      return { sbp, sbpcfg, info: {
        objects: objects.length,
        entities: objects.filter((o) => o.type === "SaveEntity").length,
        lightweightAsObjects: [...data].filter(isLB).length,
        removed: report.removed,
        clearedDanglingRefs: report.clearedRefs,
        strayWorldVectors: report.stray,
        strippedInventoryStacks: report.strippedStacks,
        origin: ORIGIN,
        extentCm: { x: wX, y: wY, z: wZ },
        designerDim: dim,
        recipes: recipeCount.size,
        unknownRecipes,
        itemCosts: Object.fromEntries(costs),
        downgrade: downgradeInfo
      } };
    }
    module2.exports = { convertCbp: convertCbp2, parseCbp: parseCbp2, readUnlockedRecipes: readUnlockedRecipes2, scanPathArray };
  }
});

// src/recipes.json
var require_recipes = __commonJS({
  "src/recipes.json"(exports2, module2) {
    module2.exports = { Recipe_Wall_Concrete_8x1_C: [["Desc_Cement_C", 2]], Recipe_Wall_Concrete_8x4_C: [["Desc_Cement_C", 2]], Recipe_Wall_Concrete_8x4_ConveyorHole_01_C: [["Desc_Cement_C", 2]], Recipe_Wall_Concrete_8x4_ConveyorHole_02_C: [["Desc_Cement_C", 2]], Recipe_Wall_Concrete_8x4_ConveyorHole_03_C: [["Desc_Cement_C", 2]], Recipe_Wall_Concrete_8x4_Corner_01_C: [["Desc_Cement_C", 2]], Recipe_Wall_Concrete_8x4_Corner_2_C: [["Desc_Cement_C", 2]], Recipe_Wall_Concrete_8x4_Window_01_C: [["Desc_Silica_C", 2]], Recipe_Wall_Concrete_8x4_Window_02_C: [["Desc_Silica_C", 2]], Recipe_Wall_Concrete_8x4_Window_03_C: [["Desc_Silica_C", 2]], Recipe_Wall_Concrete_8x4_Window_04_C: [["Desc_Silica_C", 2]], Recipe_Wall_Concrete_8x8_Corner_01_C: [["Desc_Cement_C", 2]], Recipe_Wall_Concrete_8x8_Corner_2_C: [["Desc_Cement_C", 2]], Recipe_Wall_Concrete_Angular_8x4_C: [["Desc_Cement_C", 2]], Recipe_Wall_Concrete_Angular_8x8_C: [["Desc_Cement_C", 2]], Recipe_Wall_Concrete_CDoor_8x4_C: [["Desc_Cement_C", 2]], Recipe_Wall_Concrete_FlipTris_8x1_C: [["Desc_Cement_C", 2]], Recipe_Wall_Concrete_FlipTris_8x2_C: [["Desc_Cement_C", 2]], Recipe_Wall_Concrete_FlipTris_8x4_C: [["Desc_Cement_C", 2]], Recipe_Wall_Concrete_FlipTris_8x8_C: [["Desc_Cement_C", 2]], Recipe_Wall_Concrete_Gate_8x4_C: [["Desc_Cement_C", 2]], Recipe_Wall_Concrete_SDoor_8x4_C: [["Desc_Cement_C", 2]], Recipe_Wall_Concrete_Tris_8x1_C: [["Desc_Cement_C", 2]], Recipe_Wall_Concrete_Tris_8x2_C: [["Desc_Cement_C", 2]], Recipe_Wall_Concrete_Tris_8x4_C: [["Desc_Cement_C", 2]], Recipe_Wall_Concrete_Tris_8x8_C: [["Desc_Cement_C", 2]], Recipe_Wall_8x4_01_C: [["Desc_Cement_C", 2]], Recipe_Wall_Conveyor_8x4_01_C: [["Desc_Cement_C", 2]], Recipe_Wall_Conveyor_8x4_02_C: [["Desc_Cement_C", 2]], Recipe_Wall_Conveyor_8x4_03_C: [["Desc_Cement_C", 2]], Recipe_Wall_Door_8x4_01_C: [["Desc_Cement_C", 2]], Recipe_Wall_Door_8x4_03_C: [["Desc_Cement_C", 2]], Recipe_Wall_Gate_8x4_01_C: [["Desc_Cement_C", 2]], Recipe_Wall_Orange_8x1_C: [["Desc_Cement_C", 2]], Recipe_Wall_Orange_8x4_Corner_01_C: [["Desc_Cement_C", 2]], Recipe_Wall_Orange_8x4_Corner_02_C: [["Desc_Cement_C", 2]], Recipe_Wall_Orange_8x8_Corner_01_C: [["Desc_Cement_C", 2]], Recipe_Wall_Orange_8x8_Corner_02_C: [["Desc_Cement_C", 2]], Recipe_Wall_Orange_Angular_8x4_C: [["Desc_Cement_C", 2]], Recipe_Wall_Orange_Angular_8x8_C: [["Desc_Cement_C", 2]], Recipe_Wall_Orange_FlipTris_8x1_C: [["Desc_Cement_C", 2]], Recipe_Wall_Orange_FlipTris_8x2_C: [["Desc_Cement_C", 2]], Recipe_Wall_Orange_FlipTris_8x4_C: [["Desc_Cement_C", 2]], Recipe_Wall_Orange_FlipTris_8x8_C: [["Desc_Cement_C", 2]], Recipe_Wall_Orange_Tris_8x1_C: [["Desc_Cement_C", 2]], Recipe_Wall_Orange_Tris_8x2_C: [["Desc_Cement_C", 2]], Recipe_Wall_Orange_Tris_8x4_C: [["Desc_Cement_C", 2]], Recipe_Wall_Orange_Tris_8x8_C: [["Desc_Cement_C", 2]], Recipe_Wall_Window_8x4_01_C: [["Desc_Silica_C", 2]], Recipe_Wall_Window_8x4_02_C: [["Desc_Silica_C", 2]], Recipe_Wall_Window_8x4_03_C: [["Desc_Silica_C", 2]], Recipe_Wall_Window_8x4_04_C: [["Desc_Silica_C", 2]], Recipe_SteelWall_8x4_Gate_01_C: [["Desc_Cement_C", 2]], Recipe_SteelWall_8x4_Window_01_C: [["Desc_Silica_C", 2]], Recipe_SteelWall_8x4_Window_02_C: [["Desc_Silica_C", 2]], Recipe_SteelWall_8x4_Window_03_C: [["Desc_Silica_C", 2]], Recipe_SteelWall_8x4_Window_04_C: [["Desc_Silica_C", 2]], Recipe_Wall_Steel_8x4_Corner_01_C: [["Desc_Cement_C", 2]], Recipe_Wall_Steel_8x4_Corner_2_C: [["Desc_Cement_C", 2]], Recipe_Wall_Steel_8x8_Corner_01_C: [["Desc_Cement_C", 2]], Recipe_Wall_Steel_8x8_Corner_2_C: [["Desc_Cement_C", 2]], Recipe_SteelWall_8x1_C: [["Desc_Cement_C", 2]], Recipe_SteelWall_FlipTris_8x1_C: [["Desc_Cement_C", 2]], Recipe_SteelWall_FlipTris_8x2_C: [["Desc_Cement_C", 2]], Recipe_SteelWall_FlipTris_8x4_C: [["Desc_Cement_C", 2]], Recipe_SteelWall_FlipTris_8x8_C: [["Desc_Cement_C", 2]], Recipe_SteelWall_Tris_8x1_C: [["Desc_Cement_C", 2]], Recipe_SteelWall_Tris_8x2_C: [["Desc_Cement_C", 2]], Recipe_SteelWall_Tris_8x4_C: [["Desc_Cement_C", 2]], Recipe_SteelWall_Tris_8x8_C: [["Desc_Cement_C", 2]], Recipe_Wall_8x4_02_C: [["Desc_Cement_C", 2]], Recipe_Wall_Conveyor_8x4_01_Steel_C: [["Desc_Cement_C", 2]], Recipe_Wall_Conveyor_8x4_02_Steel_C: [["Desc_Cement_C", 2]], Recipe_Wall_Conveyor_8x4_03_Steel_C: [["Desc_Cement_C", 2]], Recipe_Wall_Door_8x4_01_Steel_C: [["Desc_Cement_C", 2]], Recipe_Wall_Door_8x4_03_Steel_C: [["Desc_Cement_C", 2]], Recipe_WallSet_Steel_Angular_8x4_C: [["Desc_Cement_C", 2]], Recipe_WallSet_Steel_Angular_8x8_C: [["Desc_Cement_C", 2]], Recipe_ConveyorCeilingAttachment_C: [["Desc_IronRod_C", 2], ["Desc_IronPlate_C", 2], ["Desc_Cement_C", 2]], Recipe_ConveyorPole_C: [["Desc_IronRod_C", 1], ["Desc_IronPlate_C", 1], ["Desc_Cement_C", 1]], Recipe_ConveyorPoleWall_C: [["Desc_IronRod_C", 2], ["Desc_IronPlate_C", 2], ["Desc_Cement_C", 2]], Recipe_ConveyorBeltMk1_C: [["Desc_IronPlate_C", 1]], Recipe_PowerLine_C: [["Desc_Cable_C", 1]], Recipe_PowerPoleMk1_C: [["Desc_Wire_C", 3], ["Desc_IronRod_C", 1], ["Desc_Cement_C", 1]], Recipe_PowerPoleWall_C: [["Desc_Wire_C", 4], ["Desc_IronRod_C", 1]], Recipe_TradingPost_C: [["Desc_OreIron_C", 20]], Recipe_WorkBench_C: [["Desc_IronPlate_C", 3], ["Desc_IronRod_C", 3]], Recipe_GeneratorCoal_C: [["Desc_IronPlateReinforced_C", 20], ["Desc_Rotor_C", 10], ["Desc_Cable_C", 30]], Recipe_PipeSupport_C: [["Desc_IronPlate_C", 2], ["Desc_Cement_C", 2]], Recipe_PipeSupportWall_C: [["Desc_IronRod_C", 2], ["Desc_IronPlate_C", 1], ["Desc_Cement_C", 2]], Recipe_Pipeline_C: [["Desc_CopperSheet_C", 1]], Recipe_PipelineJunction_Cross_C: [["Desc_CopperSheet_C", 5]], Recipe_PipelinePump_C: [["Desc_CopperSheet_C", 2], ["Desc_Rotor_C", 2]], Recipe_PipeStorageTank_C: [["Desc_CopperSheet_C", 10], ["Desc_ModularFrame_C", 5]], Recipe_WaterPump_C: [["Desc_CopperSheet_C", 20], ["Desc_IronPlateReinforced_C", 10], ["Desc_Rotor_C", 10]], Recipe_ResourceSink_C: [["Desc_IronPlateReinforced_C", 15], ["Desc_Cable_C", 30], ["Desc_Cement_C", 45]], Recipe_ResourceSinkShop_C: [["Desc_IronScrew_C", 200], ["Desc_IronPlate_C", 10], ["Desc_Cable_C", 10]], Recipe_QuantumEncoder_C: [["Desc_MotorLightweight_C", 20], ["Desc_ComputerSuper_C", 20], ["Desc_CoolingSystem_C", 50], ["Desc_TimeCrystal_C", 50], ["Desc_FicsiteMesh_C", 100]], Recipe_Converter_C: [["Desc_ModularFrameFused_C", 10], ["Desc_CoolingSystem_C", 25], ["Desc_ModularFrameLightweight_C", 50], ["Desc_SAMFluctuator_C", 100]], Recipe_OilPump_C: [["Desc_Motor_C", 15], ["Desc_SteelPlateReinforced_C", 20], ["Desc_Cable_C", 60]], Recipe_OilRefinery_C: [["Desc_Motor_C", 10], ["Desc_SteelPlateReinforced_C", 10], ["Desc_SteelPipe_C", 30], ["Desc_CopperSheet_C", 20]], Recipe_Valve_C: [["Desc_Rubber_C", 4], ["Desc_SteelPlate_C", 4]], Recipe_SmelterMk1_C: [["Desc_ModularFrame_C", 10], ["Desc_Rotor_C", 10], ["Desc_Cement_C", 20]], Recipe_Packager_C: [["Desc_SteelPlate_C", 20], ["Desc_Rubber_C", 10], ["Desc_Plastic_C", 10]], Recipe_MinerMk2_C: [["BP_ItemDescriptorPortableMiner_C", 2], ["Desc_SteelPlateReinforced_C", 10], ["Desc_SteelPipe_C", 20], ["Desc_ModularFrame_C", 10]], Recipe_ManufacturerMk1_C: [["Desc_Motor_C", 10], ["Desc_ModularFrame_C", 20], ["Desc_Plastic_C", 50], ["Desc_Cable_C", 50]], Recipe_AssemblerMk1_C: [["Desc_IronPlateReinforced_C", 8], ["Desc_Rotor_C", 4], ["Desc_Cable_C", 10]], Recipe_HadronCollider_C: [["Desc_MotorLightweight_C", 10], ["Desc_ComputerSuper_C", 10], ["Desc_ModularFrameFused_C", 25], ["Desc_CoolingSystem_C", 50], ["Desc_HighSpeedWire_C", 500]], Recipe_Blender_C: [["Desc_Computer_C", 10], ["Desc_ModularFrameHeavy_C", 10], ["Desc_Motor_C", 20], ["Desc_AluminumCasing_C", 50]], Recipe_GeneratorNuclear_C: [["Desc_ComputerSuper_C", 10], ["Desc_ModularFrameHeavy_C", 25], ["Desc_AluminumPlate_C", 100], ["Desc_Cable_C", 200], ["Desc_Cement_C", 250]], Recipe_FrackingExtractor_C: [["Desc_SteelPlate_C", 10], ["Desc_AluminumCasing_C", 10]], Recipe_FrackingSmasher_C: [["Desc_ModularFrameLightweight_C", 10], ["Desc_ModularFrameHeavy_C", 25], ["Desc_Motor_C", 50], ["Desc_AluminumPlate_C", 50], ["Desc_Rubber_C", 100]], Recipe_DroneStation_C: [["Desc_ModularFrameHeavy_C", 20], ["Desc_HighSpeedConnector_C", 20], ["Desc_AluminumPlate_C", 50], ["Desc_AluminumCasing_C", 50], ["Desc_ModularFrameLightweight_C", 10]], Recipe_DroneTransport_C: [["Desc_Motor_C", 4], ["Desc_AluminumPlate_C", 10], ["Desc_ModularFrameLightweight_C", 1], ["Desc_CircuitBoardHighSpeed_C", 2], ["BP_ItemDescriptorPortableMiner_C", 1]], Recipe_ConveyorBeltMk5_C: [["Desc_AluminumPlate_C", 1]], Recipe_ConveyorLiftMk5_C: [["Desc_AluminumPlate_C", 2]], Recipe_MinerMk3_C: [["BP_ItemDescriptorPortableMiner_C", 3], ["Desc_SteelPipe_C", 50], ["Desc_ComputerSuper_C", 5], ["Desc_ModularFrameFused_C", 10], ["Desc_MotorLightweight_C", 3]], Recipe_ConveyorBeltMk6_C: [["Desc_FicsiteMesh_C", 1], ["Desc_TimeCrystal_C", 1]], Recipe_ConveyorLiftMk6_C: [["Desc_FicsiteMesh_C", 2], ["Desc_TimeCrystal_C", 2]], Recipe_Portal_C: [["Desc_MotorLightweight_C", 5], ["Desc_ModularFrameLightweight_C", 10], ["Desc_QuantumOscillator_C", 15], ["Desc_SAMFluctuator_C", 25], ["Desc_FicsiteMesh_C", 50]], Recipe_PortalSatellite_C: [["Desc_ModularFrameLightweight_C", 5], ["Desc_QuantumOscillator_C", 10], ["Desc_SAMFluctuator_C", 25], ["Desc_FicsiteMesh_C", 25]], Recipe_BlueprintDesigner_Mk3_C: [["Desc_TemporalProcessor_C", 10], ["Desc_ModularFrameFused_C", 20], ["Desc_TimeCrystal_C", 50], ["Desc_FicsiteMesh_C", 100]], Recipe_RailroadBlockSignal_C: [["Desc_SteelPipe_C", 2], ["Desc_Computer_C", 1]], Recipe_RailroadPathSignal_C: [["Desc_SteelPipe_C", 2], ["Desc_Computer_C", 1]], Recipe_BlueprintDesigner_Mk2_C: [["Desc_ModularFrameHeavy_C", 10], ["Desc_Computer_C", 20], ["Desc_Rubber_C", 100], ["Desc_Cement_C", 100]], Recipe_PipelineMK2_C: [["Desc_CopperSheet_C", 2], ["Desc_Plastic_C", 1]], Recipe_PipelinePumpMK2_C: [["Desc_ModularFrameHeavy_C", 1], ["Desc_Motor_C", 2], ["Desc_Plastic_C", 10]], Recipe_TrainDockingStation_C: [["Desc_Motor_C", 5], ["Desc_SteelPlateReinforced_C", 10], ["Desc_Plastic_C", 25], ["Desc_Cement_C", 50], ["Desc_Wire_C", 100]], Recipe_TrainDockingStationLiquid_C: [["Desc_Motor_C", 5], ["Desc_SteelPlateReinforced_C", 10], ["Desc_Plastic_C", 25], ["Desc_Cement_C", 50], ["Desc_Wire_C", 100]], Recipe_TrainPlatformEmpty_C: [["Desc_SteelPlateReinforced_C", 10], ["Desc_Cement_C", 50]], Recipe_TrainPlatformEmpty_02_C: [["Desc_SteelPlateReinforced_C", 10], ["Desc_Cement_C", 50]], Recipe_TrainStation_C: [["Desc_SteelPlateReinforced_C", 10], ["Desc_Plastic_C", 50], ["Desc_Cement_C", 50], ["Desc_Wire_C", 200]], Recipe_RailroadTrack_C: [["Desc_SteelPipe_C", 1], ["Desc_SteelPlate_C", 1]], Recipe_FreightWagon_C: [["Desc_ModularFrame_C", 5], ["Desc_SteelPipe_C", 10], ["Desc_SteelPlate_C", 10]], Recipe_Locomotive_C: [["Desc_ModularFrame_C", 5], ["Desc_Motor_C", 10], ["Desc_SteelPipe_C", 20], ["Desc_Rubber_C", 20], ["Desc_Wire_C", 50]], Recipe_ConveyorBeltMk4_C: [["Desc_SteelPlateReinforced_C", 1]], Recipe_ConveyorLiftMk4_C: [["Desc_SteelPlateReinforced_C", 2]], Recipe_Truck_C: [["Desc_Motor_C", 15], ["Desc_SteelPlateReinforced_C", 20], ["Desc_ModularFrame_C", 20], ["Desc_Rubber_C", 50]], Recipe_GeneratorFuel_C: [["Desc_Motor_C", 15], ["Desc_SteelPlateReinforced_C", 15], ["Desc_CopperSheet_C", 30], ["Desc_Rubber_C", 50], ["Desc_HighSpeedWire_C", 50]], Recipe_IndustrialTank_C: [["Desc_SteelPlateReinforced_C", 5], ["Desc_CopperSheet_C", 10], ["Desc_Plastic_C", 25]], Recipe_ConveyorBeltMk3_C: [["Desc_SteelPlate_C", 1]], Recipe_ConveyorLiftMk3_C: [["Desc_SteelPlate_C", 2]], Recipe_PipeSupportStackable_C: [["Desc_IronPlate_C", 4], ["Desc_IronRod_C", 2], ["Desc_Cement_C", 2]], Recipe_StorageContainerMk2_C: [["Desc_SteelPlate_C", 20], ["Desc_SteelPipe_C", 20]], Recipe_BlueprintDesigner_C: [["Desc_ModularFrame_C", 15], ["Desc_Cable_C", 25], ["Desc_Cement_C", 100], ["Desc_SteelPlate_C", 100]], Recipe_PipeHyperStart_C: [["Desc_SteelPlateReinforced_C", 4], ["Desc_Rotor_C", 4], ["Desc_SteelPipe_C", 10]], Recipe_HyperPoleStackable_C: [["Desc_IronPlate_C", 4], ["Desc_IronRod_C", 2], ["Desc_Cement_C", 2]], Recipe_HyperTubeWallSupport_C: [["Desc_IronPlate_C", 2], ["Desc_Cement_C", 2]], Recipe_PipeHyperSupport_C: [["Desc_IronPlate_C", 2], ["Desc_Cement_C", 2]], Recipe_PipeHyper_C: [["Desc_CopperSheet_C", 1], ["Desc_SteelPipe_C", 1]], Recipe_PowerStorageMk1_C: [["Desc_SteelPlateReinforced_C", 5], ["Desc_ModularFrame_C", 10], ["Desc_Wire_C", 100]], Recipe_PowerTower_C: [["Desc_Cement_C", 10], ["Desc_Wire_C", 20], ["Desc_SteelPlate_C", 20]], Recipe_PowerTowerPlatform_C: [["Desc_Cement_C", 10], ["Desc_Wire_C", 20], ["Desc_SteelPlate_C", 20]], Recipe_TruckStation_C: [["Desc_ModularFrame_C", 15], ["Desc_Rotor_C", 20], ["Desc_Cable_C", 50]], Recipe_Tractor_C: [["Desc_ModularFrame_C", 5], ["Desc_Rotor_C", 5], ["Desc_IronPlateReinforced_C", 10]], Recipe_ConveyorBeltMk2_C: [["Desc_IronPlateReinforced_C", 1]], Recipe_ConveyorLiftMk2_C: [["Desc_IronPlateReinforced_C", 2]], Recipe_ConveyorPoleStackable_C: [["Desc_IronRod_C", 2], ["Desc_IronPlate_C", 2], ["Desc_Cement_C", 2]], Recipe_JumpPadAdjustable_C: [["Desc_Rotor_C", 2], ["Desc_IronPlate_C", 15], ["Desc_Cable_C", 10]], Recipe_UJellyLandingPad_C: [["Desc_Rotor_C", 2], ["Desc_Cable_C", 20], ["Desc_GenericBiomass_C", 200]], Recipe_Mam_C: [["Desc_IronPlateReinforced_C", 5], ["Desc_Cable_C", 15], ["Desc_Wire_C", 45]], Recipe_StoragePlayer_C: [["Desc_IronPlate_C", 6], ["Desc_IronRod_C", 6]], Recipe_ConveyorAttachmentMerger_C: [["Desc_IronPlate_C", 2], ["Desc_IronRod_C", 2]], Recipe_ConveyorAttachmentSplitter_C: [["Desc_IronPlate_C", 2], ["Desc_Cable_C", 2]], Recipe_ConveyorLiftMk1_C: [["Desc_IronPlate_C", 2]], Recipe_QuarterPipeMiddle_Ficsit_4x1_C: [["Desc_Cement_C", 5]], Recipe_QuarterPipeMiddle_Ficsit_4x2_C: [["Desc_Cement_C", 5]], Recipe_QuarterPipeMiddle_Ficsit_4x4_C: [["Desc_Cement_C", 5]], Recipe_QuarterPipeMiddleInCorner_Ficsit_8x1_C: [["Desc_Cement_C", 5]], Recipe_QuarterPipeMiddleInCorner_Ficsit_8x2_C: [["Desc_Cement_C", 5]], Recipe_QuarterPipeMiddleInCorner_Ficsit_8x4_C: [["Desc_Cement_C", 5]], Recipe_QuarterPipeMiddleOutCorner_Ficsit_4x1_C: [["Desc_Cement_C", 5]], Recipe_QuarterPipeMiddleOutCorner_Ficsit_4x2_C: [["Desc_Cement_C", 5]], Recipe_QuarterPipeMiddleOutCorner_Ficsit_4x4_C: [["Desc_Cement_C", 5]], Recipe_Stair_FicsitSet_8x1_01_C: [["Desc_Cement_C", 5]], Recipe_Stair_FicsitSet_8x2_01_C: [["Desc_Cement_C", 5]], Recipe_Stair_FicsitSet_8x4_01_C: [["Desc_Cement_C", 5]], Recipe_Foundation_8x1_01_C: [["Desc_Cement_C", 5]], Recipe_Foundation_8x2_01_C: [["Desc_Cement_C", 5]], Recipe_Foundation_8x4_01_C: [["Desc_Cement_C", 5]], Recipe_QuarterPipe_C: [["Desc_Cement_C", 5]], Recipe_QuarterPipe_02_C: [["Desc_Cement_C", 5]], Recipe_QuarterPipeCorner_01_C: [["Desc_Cement_C", 5]], Recipe_QuarterPipeCorner_02_C: [["Desc_Cement_C", 5]], Recipe_QuarterPipeCorner_03_C: [["Desc_Cement_C", 5]], Recipe_QuarterPipeCorner_04_C: [["Desc_Cement_C", 5]], Recipe_Ramp_8x1_01_C: [["Desc_Cement_C", 5]], Recipe_Ramp_8x2_01_C: [["Desc_Cement_C", 5]], Recipe_Ramp_8x4_01_C: [["Desc_Cement_C", 5]], Recipe_Ramp_8x4_Inverted_01_C: [["Desc_Cement_C", 5]], Recipe_Ramp_8x8x8_C: [["Desc_Cement_C", 5]], Recipe_Ramp_Diagonal_8x1_01_C: [["Desc_Cement_C", 5]], Recipe_Ramp_Diagonal_8x1_02_C: [["Desc_Cement_C", 5]], Recipe_Ramp_Diagonal_8x2_01_C: [["Desc_Cement_C", 5]], Recipe_Ramp_Diagonal_8x2_02_C: [["Desc_Cement_C", 5]], Recipe_Ramp_Diagonal_8x4_01_C: [["Desc_Cement_C", 5]], Recipe_Ramp_Diagonal_8x4_02_C: [["Desc_Cement_C", 5]], Recipe_RampDouble_C: [["Desc_Cement_C", 5]], Recipe_RampDouble_8x1_C: [["Desc_Cement_C", 5]], Recipe_RampInverted_8x1_C: [["Desc_Cement_C", 5]], Recipe_RampInverted_8x1_Corner_01_C: [["Desc_Cement_C", 5]], Recipe_RampInverted_8x1_Corner_02_C: [["Desc_Cement_C", 5]], Recipe_RampInverted_8x2_01_C: [["Desc_Cement_C", 5]], Recipe_RampInverted_8x2_Corner_01_C: [["Desc_Cement_C", 5]], Recipe_RampInverted_8x2_Corner_02_C: [["Desc_Cement_C", 5]], Recipe_RampInverted_8x4_Corner_01_C: [["Desc_Cement_C", 5]], Recipe_RampInverted_8x4_Corner_02_C: [["Desc_Cement_C", 5]], Recipe_LookoutTower_C: [["Desc_IronPlate_C", 5], ["Desc_IronRod_C", 5]], Recipe_DownQuarterPipe_Concrete_8x4_C: [["Desc_Cement_C", 5]], Recipe_DownQuarterPipe_ConcreteInCorner_8x4_C: [["Desc_Cement_C", 5]], Recipe_DownQuarterPipe_ConcreteOutCorner_8x4_C: [["Desc_Cement_C", 5]], Recipe_Foundation_Concrete_8x1_C: [["Desc_Cement_C", 5]], Recipe_Foundation_Concrete_8x2_C: [["Desc_Cement_C", 5]], Recipe_Foundation_Concrete_8x4_C: [["Desc_Cement_C", 5]], Recipe_InvertedRamp_Concrete_8x1_C: [["Desc_Cement_C", 5]], Recipe_InvertedRamp_Concrete_8x2_C: [["Desc_Cement_C", 5]], Recipe_InvertedRamp_Concrete_8x4_C: [["Desc_Cement_C", 5]], Recipe_InvertedRamp_DCorner_Concrete_8x1_C: [["Desc_Cement_C", 5]], Recipe_InvertedRamp_DCorner_Concrete_8x2_C: [["Desc_Cement_C", 5]], Recipe_InvertedRamp_DCorner_Concrete_8x4_C: [["Desc_Cement_C", 5]], Recipe_InvertedRamp_UCorner_Concrete_8x1_C: [["Desc_Cement_C", 5]], Recipe_InvertedRamp_UCorner_Concrete_8x2_C: [["Desc_Cement_C", 5]], Recipe_InvertedRamp_UCorner_Concrete_8x4_C: [["Desc_Cement_C", 5]], Recipe_QuarterPipe_Concrete_8x4_C: [["Desc_Cement_C", 5]], Recipe_QuarterPipeInCorner_Concrete_8x4_C: [["Desc_Cement_C", 5]], Recipe_QuarterPipeMiddle_Concrete_8x1_C: [["Desc_Cement_C", 5]], Recipe_QuarterPipeMiddle_Concrete_8x2_C: [["Desc_Cement_C", 5]], Recipe_QuarterPipeMiddle_Concrete_8x4_C: [["Desc_Cement_C", 5]], Recipe_QuarterPipeMiddleInCorner_Concrete_8x1_C: [["Desc_Cement_C", 5]], Recipe_QuarterPipeMiddleInCorner_Concrete_8x2_C: [["Desc_Cement_C", 5]], Recipe_QuarterPipeMiddleInCorner_Concrete_8x4_C: [["Desc_Cement_C", 5]], Recipe_QuarterPipeMiddleOutCorner_Concrete_4x1_C: [["Desc_Cement_C", 5]], Recipe_QuarterPipeMiddleOutCorner_Concrete_4x2_C: [["Desc_Cement_C", 5]], Recipe_QuarterPipeMiddleOutCorner_Concrete_4x4_C: [["Desc_Cement_C", 5]], Recipe_QuarterPipeOutCorner_Concrete_8x4_C: [["Desc_Cement_C", 5]], Recipe_Ramp_Concrete_8x1_C: [["Desc_Cement_C", 5]], Recipe_Ramp_Concrete_8x2_C: [["Desc_Cement_C", 5]], Recipe_Ramp_Concrete_8x4_C: [["Desc_Cement_C", 5]], Recipe_Ramp_DownCorner_Concrete_8x1_C: [["Desc_Cement_C", 5]], Recipe_Ramp_DownCorner_Concrete_8x2_C: [["Desc_Cement_C", 5]], Recipe_Ramp_DownCorner_Concrete_8x4_C: [["Desc_Cement_C", 5]], Recipe_Ramp_UpCorner_Concrete_8x1_C: [["Desc_Cement_C", 5]], Recipe_Ramp_UpCorner_Concrete_8x2_C: [["Desc_Cement_C", 5]], Recipe_Ramp_UpCorner_Concrete_8x4_C: [["Desc_Cement_C", 5]], Recipe_RampDouble_Concrete_8x1_C: [["Desc_Cement_C", 5]], Recipe_RampDouble_Concrete_8x2_C: [["Desc_Cement_C", 5]], Recipe_RampDouble_Concrete_8x4_C: [["Desc_Cement_C", 5]], Recipe_Stair_Concrete_8x1_C: [["Desc_Cement_C", 5]], Recipe_Stair_Concrete_8x2_C: [["Desc_Cement_C", 5]], Recipe_Stair_Concrete_8x4_C: [["Desc_Cement_C", 5]], Recipe_DownQuarterPipe_Grip_8x4_C: [["Desc_Cement_C", 5]], Recipe_DownQuarterPipe_GripInCorner_8x4_C: [["Desc_Cement_C", 5]], Recipe_DownQuarterPipe_GripOutCorner_8x4_C: [["Desc_Cement_C", 5]], Recipe_Foundation_Metal_8x1_C: [["Desc_Cement_C", 5]], Recipe_Foundation_Metal_8x2_C: [["Desc_Cement_C", 5]], Recipe_Foundation_Metal_8x4_C: [["Desc_Cement_C", 5]], Recipe_InvertedRamp_DCorner_Metal_8x1_C: [["Desc_Cement_C", 5]], Recipe_InvertedRamp_DCorner_Metal_8x2_C: [["Desc_Cement_C", 5]], Recipe_InvertedRamp_DCorner_Metal_8x4_C: [["Desc_Cement_C", 5]], Recipe_InvertedRamp_Metal_8x1_C: [["Desc_Cement_C", 5]], Recipe_InvertedRamp_Metal_8x2_C: [["Desc_Cement_C", 5]], Recipe_InvertedRamp_Metal_8x4_C: [["Desc_Cement_C", 5]], Recipe_InvertedRamp_UCorner_Metal_8x1_C: [["Desc_Cement_C", 5]], Recipe_InvertedRamp_UCorner_Metal_8x2_C: [["Desc_Cement_C", 5]], Recipe_InvertedRamp_UCorner_Metal_8x4_C: [["Desc_Cement_C", 5]], Recipe_QuarterPipe_Grip_8x4_C: [["Desc_Cement_C", 5]], Recipe_QuarterPipeInCorner_Grip_8x4_C: [["Desc_Cement_C", 5]], Recipe_QuarterPipeMiddle_Grip_8x1_C: [["Desc_Cement_C", 5]], Recipe_QuarterPipeMiddle_Grip_8x2_C: [["Desc_Cement_C", 5]], Recipe_QuarterPipeMiddle_Grip_8x4_C: [["Desc_Cement_C", 5]], Recipe_QuarterPipeMiddleInCorner_Grip_8x1_C: [["Desc_Cement_C", 5]], Recipe_QuarterPipeMiddleInCorner_Grip_8x2_C: [["Desc_Cement_C", 5]], Recipe_QuarterPipeMiddleInCorner_Grip_8x4_C: [["Desc_Cement_C", 5]], Recipe_QuarterPipeMiddleOutCorner_Grip_4x1_C: [["Desc_Cement_C", 5]], Recipe_QuarterPipeMiddleOutCorner_Grip_4x2_C: [["Desc_Cement_C", 5]], Recipe_QuarterPipeMiddleOutCorner_Grip_4x4_C: [["Desc_Cement_C", 5]], Recipe_QuarterPipeOutCorner_Grip_8x4_C: [["Desc_Cement_C", 5]], Recipe_Ramp_DownCorner_Metal_8x1_C: [["Desc_Cement_C", 5]], Recipe_Ramp_DownCorner_Metal_8x2_C: [["Desc_Cement_C", 5]], Recipe_Ramp_DownCorner_Metal_8x4_C: [["Desc_Cement_C", 5]], Recipe_Ramp_Metal_8x1_C: [["Desc_Cement_C", 5]], Recipe_Ramp_Metal_8x2_C: [["Desc_Cement_C", 5]], Recipe_Ramp_Metal_8x4_C: [["Desc_Cement_C", 5]], Recipe_Ramp_UpCorner_Metal_8x1_C: [["Desc_Cement_C", 5]], Recipe_Ramp_UpCorner_Metal_8x2_C: [["Desc_Cement_C", 5]], Recipe_Ramp_UpCorner_Metal_8x4_C: [["Desc_Cement_C", 5]], Recipe_RampDouble_Metal_8x1_C: [["Desc_Cement_C", 5]], Recipe_RampDouble_Metal_8x2_C: [["Desc_Cement_C", 5]], Recipe_RampDouble_Metal_8x4_C: [["Desc_Cement_C", 5]], Recipe_Stair_GripMetal_8x1_C: [["Desc_Cement_C", 5]], Recipe_Stair_GripMetal_8x2_C: [["Desc_Cement_C", 5]], Recipe_Stair_GripMetal_8x4_C: [["Desc_Cement_C", 5]], Recipe_DownQuarterPipe_ConcretePolished_8x4_C: [["Desc_Cement_C", 5]], Recipe_DownQuarterPipe_ConcretePolishedInCorner_8x4_C: [["Desc_Cement_C", 5]], Recipe_DownQuarterPipe_ConcretePolishedOutCorner_8x4_C: [["Desc_Cement_C", 5]], Recipe_Foundation_ConcretePolished_8x1_C: [["Desc_Cement_C", 5]], Recipe_InvertedRamp_DCorner_Polished_8x1_C: [["Desc_Cement_C", 5]], Recipe_InvertedRamp_DCorner_Polished_8x2_C: [["Desc_Cement_C", 5]], Recipe_InvertedRamp_DCorner_Polished_8x4_C: [["Desc_Cement_C", 5]], Recipe_InvertedRamp_Polished_8x1_C: [["Desc_Cement_C", 5]], Recipe_InvertedRamp_Polished_8x2_C: [["Desc_Cement_C", 5]], Recipe_InvertedRamp_Polished_8x4_C: [["Desc_Cement_C", 5]], Recipe_InvertedRamp_UCorner_Polished_8x1_C: [["Desc_Cement_C", 5]], Recipe_InvertedRamp_UCorner_Polished_8x2_C: [["Desc_Cement_C", 5]], Recipe_InvertedRamp_UCorner_Polished_8x4_C: [["Desc_Cement_C", 5]], Recipe_QuarterPipe_ConcretePolished_8x4_C: [["Desc_Cement_C", 5]], Recipe_QuarterPipeInCorner_ConcretePolished_8x4_C: [["Desc_Cement_C", 5]], Recipe_QuarterPipeMiddle_PolishedConcrete_8x1_C: [["Desc_Cement_C", 5]], Recipe_QuarterPipeMiddle_PolishedConcrete_8x2_C: [["Desc_Cement_C", 5]], Recipe_QuarterPipeMiddle_PolishedConcrete_8x4_C: [["Desc_Cement_C", 5]], Recipe_QuarterPipeMiddleInCorner_PolishedConcrete_8x1_C: [["Desc_Cement_C", 5]], Recipe_QuarterPipeMiddleInCorner_PolishedConcrete_8x2_C: [["Desc_Cement_C", 5]], Recipe_QuarterPipeMiddleInCorner_PolishedConcrete_8x4_C: [["Desc_Cement_C", 5]], Recipe_QuarterPipeMiddleOutCorner_PolishedConcrete_4x1_C: [["Desc_Cement_C", 5]], Recipe_QuarterPipeMiddleOutCorner_PolishedConcrete_4x2_C: [["Desc_Cement_C", 5]], Recipe_QuarterPipeMiddleOutCorner_PolishedConcrete_4x4_C: [["Desc_Cement_C", 5]], Recipe_QuarterPipeOutCorner_ConcretePolished_8x4_C: [["Desc_Cement_C", 5]], Recipe_Ramp_DownCorner_Polished_8x1_C: [["Desc_Cement_C", 5]], Recipe_Ramp_DownCorner_Polished_8x2_C: [["Desc_Cement_C", 5]], Recipe_Ramp_DownCorner_Polished_8x4_C: [["Desc_Cement_C", 5]], Recipe_Ramp_Polished_8x1_C: [["Desc_Cement_C", 5]], Recipe_Ramp_Polished_8x2_C: [["Desc_Cement_C", 5]], Recipe_Ramp_Polished_8x4_C: [["Desc_Cement_C", 5]], Recipe_Ramp_UpCorner_Polished_8x1_C: [["Desc_Cement_C", 5]], Recipe_Ramp_UpCorner_Polished_8x2_C: [["Desc_Cement_C", 5]], Recipe_Ramp_UpCorner_Polished_8x4_C: [["Desc_Cement_C", 5]], Recipe_RampDouble_Polished_8x1_C: [["Desc_Cement_C", 5]], Recipe_RampDouble_Polished_8x2_C: [["Desc_Cement_C", 5]], Recipe_RampDouble_Polished_8x4_C: [["Desc_Cement_C", 5]], Recipe_Stair_PolishedConcrete_8x1_C: [["Desc_Cement_C", 5]], Recipe_Stair_PolishedConcrete_8x2_C: [["Desc_Cement_C", 5]], Recipe_Stair_PolishedConcrete_8x4_C: [["Desc_Cement_C", 5]], Recipe_DownQuarterPipe_Asphalt_8x4_C: [["Desc_Cement_C", 5]], Recipe_DownQuarterPipe_AsphaltInCorner_8x4_C: [["Desc_Cement_C", 5]], Recipe_DownQuarterPipe_AsphaltOutCorner_8x4_C: [["Desc_Cement_C", 5]], Recipe_Foundation_Asphalt_8x1_C: [["Desc_Cement_C", 5]], Recipe_Foundation_Asphalt_8x2_C: [["Desc_Cement_C", 5]], Recipe_Foundation_Asphalt_8x4_C: [["Desc_Cement_C", 5]], Recipe_InvertedRamp_Asphalt_8x1_C: [["Desc_Cement_C", 5]], Recipe_InvertedRamp_Asphalt_8x2_C: [["Desc_Cement_C", 5]], Recipe_InvertedRamp_Asphalt_8x4_C: [["Desc_Cement_C", 5]], Recipe_InvertedRamp_DCorner_Asphalt_8x1_C: [["Desc_Cement_C", 5]], Recipe_InvertedRamp_DCorner_Asphalt_8x2_C: [["Desc_Cement_C", 5]], Recipe_InvertedRamp_DCorner_Asphalt_8x4_C: [["Desc_Cement_C", 5]], Recipe_InvertedRamp_UCorner_Asphalt_8x1_C: [["Desc_Cement_C", 5]], Recipe_InvertedRamp_UCorner_Asphalt_8x2_C: [["Desc_Cement_C", 5]], Recipe_InvertedRamp_UCorner_Asphalt_8x4_C: [["Desc_Cement_C", 5]], Recipe_QuarterPipe_Asphalt_8x4_C: [["Desc_Cement_C", 5]], Recipe_QuarterPipeInCorner_Asphalt_8x4_C: [["Desc_Cement_C", 5]], Recipe_QuarterPipeMiddle_Asphalt_8x1_C: [["Desc_Cement_C", 5]], Recipe_QuarterPipeMiddle_Asphalt_8x2_C: [["Desc_Cement_C", 5]], Recipe_QuarterPipeMiddle_Asphalt_8x4_C: [["Desc_Cement_C", 5]], Recipe_QuarterPipeMiddleInCorner_Asphalt_8x1_C: [["Desc_Cement_C", 5]], Recipe_QuarterPipeMiddleInCorner_Asphalt_8x2_C: [["Desc_Cement_C", 5]], Recipe_QuarterPipeMiddleInCorner_Asphalt_8x4_C: [["Desc_Cement_C", 5]], Recipe_QuarterPipeMiddleOutCorner_Asphalt_4x1_C: [["Desc_Cement_C", 5]], Recipe_QuarterPipeMiddleOutCorner_Asphalt_4x2_C: [["Desc_Cement_C", 5]], Recipe_QuarterPipeMiddleOutCorner_Asphalt_4x4_C: [["Desc_Cement_C", 5]], Recipe_QuarterPipeOutCorner_Asphalt_8x4_C: [["Desc_Cement_C", 5]], Recipe_Ramp_Asphalt_8x1_C: [["Desc_Cement_C", 5]], Recipe_Ramp_Asphalt_8x2_C: [["Desc_Cement_C", 5]], Recipe_Ramp_Asphalt_8x4_C: [["Desc_Cement_C", 5]], Recipe_Ramp_DownCorner_Asphalt_8x1_C: [["Desc_Cement_C", 5]], Recipe_Ramp_DownCorner_Asphalt_8x2_C: [["Desc_Cement_C", 5]], Recipe_Ramp_DownCorner_Asphalt_8x4_C: [["Desc_Cement_C", 5]], Recipe_Ramp_UpCorner_Asphalt_8x1_C: [["Desc_Cement_C", 5]], Recipe_Ramp_UpCorner_Asphalt_8x2_C: [["Desc_Cement_C", 5]], Recipe_Ramp_UpCorner_Asphalt_8x4_C: [["Desc_Cement_C", 5]], Recipe_RampDouble_Asphalt_8x1_C: [["Desc_Cement_C", 5]], Recipe_RampDouble_Asphalt_8x2_C: [["Desc_Cement_C", 5]], Recipe_RampDouble_Asphalt_8x4_C: [["Desc_Cement_C", 5]], Recipe_Stair_Asphalt_8x1_C: [["Desc_Cement_C", 5]], Recipe_Stair_Asphalt_8x2_C: [["Desc_Cement_C", 5]], Recipe_Stair_Asphalt_8x4_C: [["Desc_Cement_C", 5]], Recipe_AlienPowerBuilding_C: [["Desc_WAT1_C", 10], ["Desc_SAMFluctuator_C", 50], ["Desc_Cable_C", 100], ["Desc_SteelPlateReinforced_C", 50], ["Desc_Motor_C", 25], ["Desc_Computer_C", 10]], Recipe_CentralStorage_C: [["Desc_WAT2_C", 1], ["Desc_SAMFluctuator_C", 10], ["Desc_ModularFrame_C", 10], ["Desc_Wire_C", 100]], Recipe_GeneratorGeoThermal_C: [["Desc_Motor_C", 10], ["Desc_ModularFrame_C", 25], ["Desc_HighSpeedConnector_C", 25], ["Desc_CopperSheet_C", 50], ["Desc_Wire_C", 250]], Recipe_ConveyorAttachmentSplitterProgrammable_C: [["Desc_ModularFrameHeavy_C", 1], ["Desc_Computer_C", 2], ["Desc_CircuitBoardHighSpeed_C", 5]], Recipe_PowerPoleMk3_C: [["Desc_HighSpeedConnector_C", 2], ["Desc_SteelPipe_C", 2], ["Desc_Rubber_C", 3]], Recipe_PriorityPowerSwitch_C: [["Desc_HighSpeedConnector_C", 2], ["Desc_SteelPlate_C", 6], ["Desc_HighSpeedWire_C", 50]], Recipe_PowerPoleMk2_C: [["Desc_HighSpeedWire_C", 6], ["Desc_IronRod_C", 2], ["Desc_Cement_C", 2]], Recipe_PowerSwitch_C: [["Desc_HighSpeedWire_C", 20], ["Desc_SteelPlate_C", 4], ["Desc_CircuitBoardHighSpeed_C", 1]], Recipe_ConveyorAttachmentSplitterSmart_C: [["Desc_IronPlateReinforced_C", 2], ["Desc_Rotor_C", 2], ["Desc_CircuitBoardHighSpeed_C", 1]], Recipe_RadarTower_C: [["Desc_Computer_C", 10], ["Desc_ModularFrameHeavy_C", 20], ["Desc_CrystalOscillator_C", 25], ["Desc_Cable_C", 100]], Recipe_Explorer_C: [["Desc_CrystalOscillator_C", 5], ["Desc_Motor_C", 5], ["Desc_ModularFrame_C", 10], ["Desc_SteelPipe_C", 15]], Recipe_Flat_Frame_01_C: [["Desc_SteelPlate_C", 2]], Recipe_Foundation_Frame_01_C: [["Desc_SteelPlate_C", 5]], Recipe_FoundationGlass_01_C: [["Desc_SteelPlate_C", 2], ["Desc_Cement_C", 5]], Recipe_Ramp_Frame_01_C: [["Desc_SteelPlate_C", 5]], Recipe_Ramp_Frame_Inverted_01_C: [["Desc_SteelPlate_C", 5]], Recipe_Wall_Frame_01_C: [["Desc_SteelPlate_C", 2]], Recipe_Railing_01_C: [["Desc_IronRod_C", 2]], Recipe_Pillar_Small_Metal_C: [["Desc_IronPlate_C", 1], ["Desc_Cement_C", 2]], Recipe_PillarBase_Small_C: [["Desc_Cement_C", 3]], Recipe_PillarBase_C: [["Desc_Cement_C", 5]], Recipe_PillarMiddle_C: [["Desc_IronPlate_C", 2], ["Desc_Cement_C", 3]], Recipe_Ladder_C: [["Desc_IronRod_C", 2]], Recipe_CyberWagon_C: [["Desc_IronPlateReinforced_C", 10]], Recipe_Gate_Automated_8x4_C: [["Desc_IronPlate_C", 6]], Recipe_HyperTubeWallHole_C: [["Desc_IronPlate_C", 2], ["Desc_Cement_C", 2]], Recipe_PipeSupportWallHole_C: [["Desc_IronRod_C", 2], ["Desc_IronPlate_C", 1], ["Desc_Cement_C", 2]], Recipe_FoundationPassthrough_Pipe_C: [["Desc_IronRod_C", 2], ["Desc_IronPlate_C", 2], ["Desc_Cement_C", 2]], Recipe_PowerPoleWallDouble_C: [["Desc_Wire_C", 8], ["Desc_IronRod_C", 2]], Recipe_PowerPoleWallDoubleMk2_C: [["Desc_HighSpeedWire_C", 16], ["Desc_IronRod_C", 4]], Recipe_PowerPoleWallMk2_C: [["Desc_HighSpeedWire_C", 8], ["Desc_IronRod_C", 2]], Recipe_PowerPoleWallDoubleMk3_C: [["Desc_HighSpeedConnector_C", 6], ["Desc_SteelPipe_C", 6]], Recipe_PowerPoleWallMk3_C: [["Desc_HighSpeedConnector_C", 3], ["Desc_SteelPipe_C", 3]], Recipe_StreetLight_C: [["Desc_HighSpeedWire_C", 10], ["Desc_Wire_C", 4], ["Desc_IronRod_C", 4]], Recipe_CeilingLight_C: [["Desc_HighSpeedWire_C", 50], ["Desc_Wire_C", 16], ["Desc_SteelPlate_C", 6]], Recipe_FloodlightPole_C: [["Desc_HighSpeedWire_C", 25], ["Desc_CopperSheet_C", 4], ["Desc_SteelPlateReinforced_C", 8]], Recipe_FloodlightWall_C: [["Desc_HighSpeedWire_C", 25], ["Desc_CopperSheet_C", 4], ["Desc_SteelPlateReinforced_C", 2]], Recipe_Roof_Orange_01_C: [["Desc_Cement_C", 3]], Recipe_Roof_Orange_02_C: [["Desc_Cement_C", 3]], Recipe_Roof_Orange_03_C: [["Desc_Cement_C", 3]], Recipe_Roof_Orange_04_C: [["Desc_Cement_C", 3]], Recipe_Roof_Orange_InCorner_01_C: [["Desc_Cement_C", 3]], Recipe_Roof_Orange_InCorner_02_C: [["Desc_Cement_C", 3]], Recipe_Roof_Orange_InCorner_03_C: [["Desc_Cement_C", 3]], Recipe_Roof_Orange_OutCorner_01_C: [["Desc_Cement_C", 3]], Recipe_Roof_Orange_OutCorner_02_C: [["Desc_Cement_C", 3]], Recipe_Roof_Orange_OutCorner_03_C: [["Desc_Cement_C", 3]], Recipe_Roof_Window_01_C: [["Desc_Cement_C", 3]], Recipe_Roof_Window_02_C: [["Desc_Cement_C", 3]], Recipe_Roof_Window_03_C: [["Desc_Cement_C", 3]], Recipe_Roof_Window_04_C: [["Desc_Cement_C", 3]], Recipe_Roof_Window_InCorner_01_C: [["Desc_Cement_C", 3]], Recipe_Roof_Window_InCorner_02_C: [["Desc_Cement_C", 3]], Recipe_Roof_Window_InCorner_03_C: [["Desc_Cement_C", 3]], Recipe_Roof_Window_OutCorner_01_C: [["Desc_Cement_C", 3]], Recipe_Roof_Window_OutCorner_02_C: [["Desc_Cement_C", 3]], Recipe_Roof_Window_OutCorner_03_C: [["Desc_Cement_C", 3]], Recipe_Roof_A_01_C: [["Desc_Cement_C", 3]], Recipe_Roof_A_02_C: [["Desc_Cement_C", 3]], Recipe_Roof_A_03_C: [["Desc_Cement_C", 3]], Recipe_Roof_A_04_C: [["Desc_Cement_C", 3]], Recipe_Roof_Metal_InCorner_01_C: [["Desc_Cement_C", 3]], Recipe_Roof_Metal_InCorner_02_C: [["Desc_Cement_C", 3]], Recipe_Roof_Metal_InCorner_03_C: [["Desc_Cement_C", 3]], Recipe_Roof_Metal_OutCorner_01_C: [["Desc_Cement_C", 3]], Recipe_Roof_Metal_OutCorner_02_C: [["Desc_Cement_C", 3]], Recipe_Roof_Metal_OutCorner_03_C: [["Desc_Cement_C", 3]], Recipe_Roof_Tar_01_C: [["Desc_Cement_C", 3]], Recipe_Roof_Tar_02_C: [["Desc_Cement_C", 3]], Recipe_Roof_Tar_03_C: [["Desc_Cement_C", 3]], Recipe_Roof_Tar_04_C: [["Desc_Cement_C", 3]], Recipe_Roof_Tar_InCorner_01_C: [["Desc_Cement_C", 3]], Recipe_Roof_Tar_InCorner_02_C: [["Desc_Cement_C", 3]], Recipe_Roof_Tar_InCorner_03_C: [["Desc_Cement_C", 3]], Recipe_Roof_Tar_OutCorner_01_C: [["Desc_Cement_C", 3]], Recipe_Roof_Tar_OutCorner_02_C: [["Desc_Cement_C", 3]], Recipe_Roof_Tar_OutCorner_03_C: [["Desc_Cement_C", 3]], Recipe_PipelineMK2_NoIndicator_C: [["Desc_CopperSheet_C", 2], ["Desc_Plastic_C", 1]], Recipe_Pipeline_NoIndicator_C: [["Desc_CopperSheet_C", 1]], Recipe_StorageMedkit_C: [["Desc_IronPlate_C", 6], ["Desc_IronRod_C", 6]], Recipe_LightsControlPanel_C: [["Desc_Cable_C", 10], ["Desc_IronPlateReinforced_C", 5], ["Desc_CircuitBoardHighSpeed_C", 3]], Recipe_StandaloneWidgetSign_Small_C: [["Desc_IronPlate_C", 2], ["Desc_QuartzCrystal_C", 2]], Recipe_StandaloneWidgetSign_SmallVeryWide_C: [["Desc_IronPlate_C", 4], ["Desc_QuartzCrystal_C", 4]], Recipe_StandaloneWidgetSign_SmallWide_C: [["Desc_IronPlate_C", 3], ["Desc_QuartzCrystal_C", 3]], Recipe_StandaloneWidgetSign_Square_Tiny_C: [["Desc_IronPlate_C", 1], ["Desc_QuartzCrystal_C", 1]], Recipe_FoundationPassthrough_Hypertube_C: [["Desc_IronRod_C", 2], ["Desc_IronPlate_C", 2], ["Desc_Cement_C", 2]], Recipe_StorageHazard_C: [["Desc_IronPlate_C", 6], ["Desc_IronRod_C", 6]], Recipe_Wall_Window_8x4_05_C: [["Desc_Silica_C", 2], ["Desc_SteelPlate_C", 2]], Recipe_Wall_Window_8x4_06_C: [["Desc_Silica_C", 2], ["Desc_SteelPlate_C", 2]], Recipe_Wall_Window_8x4_07_C: [["Desc_Silica_C", 2], ["Desc_SteelPlate_C", 2]], Recipe_Wall_Window_Thin_8x4_01_C: [["Desc_Silica_C", 2], ["Desc_SteelPlate_C", 2]], Recipe_Wall_Window_Thin_8x4_02_C: [["Desc_Silica_C", 2], ["Desc_SteelPlate_C", 2]], Recipe_Pillar_Small_Frame_C: [["Desc_SteelPlate_C", 3]], Recipe_PillarMiddle_Frame_C: [["Desc_SteelPlate_C", 5]], Recipe_ChainLinkFence_C: [["Desc_IronRod_C", 2]], Recipe_TarpFence_C: [["Desc_IronRod_C", 2]], Recipe_Barrier_Low_01_C: [["Desc_Cement_C", 1], ["Desc_IronPlate_C", 1]], Recipe_Barrier_Tall_01_C: [["Desc_Cement_C", 1], ["Desc_IronPlate_C", 1]], Recipe_Concrete_Barrier_01_C: [["Desc_Cement_C", 2]], Recipe_StandaloneWidgetSign_Medium_C: [["Desc_IronPlateReinforced_C", 2], ["Desc_QuartzCrystal_C", 5]], Recipe_StandaloneWidgetSign_Portrait_C: [["Desc_IronPlateReinforced_C", 4], ["Desc_QuartzCrystal_C", 10]], Recipe_StandaloneWidgetSign_Square_C: [["Desc_IronPlateReinforced_C", 3], ["Desc_QuartzCrystal_C", 10]], Recipe_StandaloneWidgetSign_Square_Small_C: [["Desc_IronPlateReinforced_C", 1], ["Desc_QuartzCrystal_C", 5]], Recipe_FoundationPassthrough_Lift_C: [["Desc_IronRod_C", 2], ["Desc_IronPlate_C", 2], ["Desc_Cement_C", 2]], Recipe_Pillar_Small_Concrete_C: [["Desc_Cement_C", 3]], Recipe_PillarMiddle_Concrete_C: [["Desc_Cement_C", 5]], Recipe_Catwalk_Cross_C: [["Desc_IronRod_C", 2], ["Desc_IronPlate_C", 1]], Recipe_Catwalk_Ramp_C: [["Desc_IronRod_C", 2], ["Desc_IronPlate_C", 1]], Recipe_Catwalk_Stairs_C: [["Desc_IronRod_C", 2], ["Desc_IronPlate_C", 1]], Recipe_Catwalk_Straight_C: [["Desc_IronRod_C", 2], ["Desc_IronPlate_C", 1]], Recipe_Catwalk_T_C: [["Desc_IronRod_C", 2], ["Desc_IronPlate_C", 1]], Recipe_Catwalk_Turn_C: [["Desc_IronRod_C", 2], ["Desc_IronPlate_C", 1]], Recipe_StandaloneWidgetSign_Huge_C: [["Desc_SteelPlateReinforced_C", 12], ["Desc_CopperSheet_C", 20], ["Desc_CrystalOscillator_C", 5]], Recipe_StandaloneWidgetSign_Large_C: [["Desc_SteelPlateReinforced_C", 3], ["Desc_CopperSheet_C", 4], ["Desc_CrystalOscillator_C", 1]], Recipe_Beam_C: [["Desc_SteelPlate_C", 1]], Recipe_Beam_Connector_C: [["Desc_Cement_C", 2]], Recipe_Beam_Connector_Double_C: [["Desc_Cement_C", 2]], Recipe_Beam_Painted_C: [["Desc_SteelPlate_C", 1]], Recipe_Beam_Support_C: [["Desc_Cement_C", 2]], Recipe_GeneratorBiomass_Automated_C: [["Desc_IronPlate_C", 15], ["Desc_IronRod_C", 15], ["Desc_Wire_C", 25]], Recipe_SpaceElevator_C: [["Desc_Cement_C", 500], ["Desc_IronPlate_C", 250], ["Desc_IronRod_C", 400], ["Desc_Wire_C", 1500]], Recipe_MinerMk1_C: [["BP_ItemDescriptorPortableMiner_C", 1], ["Desc_IronPlate_C", 10], ["Desc_Cement_C", 10]], Recipe_StorageContainerMk1_C: [["Desc_IronPlate_C", 10], ["Desc_IronRod_C", 10]], Recipe_ConstructorMk1_C: [["Desc_IronPlateReinforced_C", 2], ["Desc_Cable_C", 8]], Recipe_SmelterBasicMk1_C: [["Desc_IronRod_C", 5], ["Desc_Wire_C", 8]], Recipe_Workshop_C: [["Desc_IronPlate_C", 6], ["Desc_IronRod_C", 4]] };
  }
});

// src/cli-entry.js
var fs = require("fs");
var { convertCbp, parseCbp, readUnlockedRecipes } = require_core();
var recipes = require_recipes();
var args = process.argv.slice(2);
var si = args.indexOf("--save");
var savePath = si >= 0 ? args[si + 1] : null;
if (si >= 0) args.splice(si, 2);
var flags = args.filter((a) => a.startsWith("--"));
var pos = args.filter((a) => !a.startsWith("--"));
if (!pos[0] || flags.includes("--help")) {
  console.log("Usage: node cbp2sbp.js <input.cbp> [output-basename] [--keep-rail] [--keep-proxy] [--keep-miner] [--save world.sav]");
  console.log("  --save: Spielstand lesen und nicht freigeschaltete Geb\xE4ude herabstufen (Belts/Lifts/Rohre)");
  process.exit(pos[0] ? 0 : 1);
}
var out = pos[1] || pos[0].replace(/\.cbp$/i, "");
var name = out.split(/[\\/]/).pop();
var available = savePath ? readUnlockedRecipes(new Uint8Array(fs.readFileSync(savePath))) : null;
if (available) console.log("Spielstand: " + available.length + " freigeschaltete Rezepte");
var r = convertCbp(parseCbp(new Uint8Array(fs.readFileSync(pos[0]))), {
  name,
  description: "Converted from " + pos[0].split(/[\\/]/).pop(),
  keepRail: flags.includes("--keep-rail"),
  keepProxy: flags.includes("--keep-proxy"),
  removeMiner: !flags.includes("--keep-miner"),
  availableRecipes: available
}, recipes);
fs.writeFileSync(out + ".sbp", r.sbp);
fs.writeFileSync(out + ".sbpcfg", r.sbpcfg);
console.log(JSON.stringify(r.info, null, 1));
console.log("Geschrieben: " + out + ".sbp / .sbpcfg");
