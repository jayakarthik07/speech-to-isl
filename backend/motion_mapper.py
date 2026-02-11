# backend/motion_mapper.py

# Canonical HamNoSys → Motion Values
HAMNOSYS_MAP = {
    "hamflathand": {
        "RightHandIndex1": 0,
        "RightHandIndex2": 0,
        "RightHandIndex3": 0,
        "RightHandMiddle1": 0,
        "RightHandMiddle2": 0,
        "RightHandMiddle3": 0,
        "RightHandRing1": 0,
        "RightHandRing2": 0,
        "RightHandRing3": 0,
        "RightHandPinky1": 0,
        "RightHandPinky2": 0,
        "RightHandPinky3": 0,
        "RightHandThumb1": 0.2,
        "RightHandThumb2": 0.1
    },
    "hamfist": {
        "RightHandIndex1": -1.2,
        "RightHandIndex2": -1.2,
        "RightHandIndex3": -1.2,
        "RightHandMiddle1": -1.2,
        "RightHandMiddle2": -1.2,
        "RightHandMiddle3": -1.2,
        "RightHandRing1": -1.2,
        "RightHandRing2": -1.2,
        "RightHandRing3": -1.2,
        "RightHandPinky1": -1.2,
        "RightHandPinky2": -1.2,
        "RightHandPinky3": -1.2
    },
    "hampalmd": {
        "RightHand": -0.8
    }
}

# Canonical → Actual Bone mapping (automapper)
# Fill dynamically according to your SignEngine.bones
# Example for Mixamo naming
AUTOMAP = {
    "RightHandIndex1": "mixamorig:Index1_R",
    "RightHandIndex2": "mixamorig:Index2_R",
    "RightHandIndex3": "mixamorig:Index3_R",
    "RightHandMiddle1": "mixamorig:Middle1_R",
    "RightHandMiddle2": "mixamorig:Middle2_R",
    "RightHandMiddle3": "mixamorig:Middle3_R",
    "RightHandRing1": "mixamorig:Ring1_R",
    "RightHandRing2": "mixamorig:Ring2_R",
    "RightHandRing3": "mixamorig:Ring3_R",
    "RightHandPinky1": "mixamorig:Pinky1_R",
    "RightHandPinky2": "mixamorig:Pinky2_R",
    "RightHandPinky3": "mixamorig:Pinky3_R",
    "RightHandThumb1": "mixamorig:Thumb1_R",
    "RightHandThumb2": "mixamorig:Thumb2_R",
    "RightHand": "mixamorig:RightHand"
}

def hamnosys_to_motion(ham_string):
    """
    Converts a HamNoSys string into a list of motions.
    Each motion dict uses canonical names; frontend resolves to actual names.
    """
    motions = []
    for symbol in ham_string.split(","):
        if symbol in HAMNOSYS_MAP:
            motions.append(HAMNOSYS_MAP[symbol])
    return motions
