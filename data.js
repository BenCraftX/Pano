var APP_DATA = {
  "scenes": [
    {
      "id": "0-keller-2",
      "name": "keller 2",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        },
        {
          "tileSize": 512,
          "size": 4096
        }
      ],
      "faceSize": 2992,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -0.48150363079413694,
          "pitch": 0.014281675205026545,
          "rotation": 0,
          "target": "1-keller"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "1-keller",
      "name": "keller",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        },
        {
          "tileSize": 512,
          "size": 4096
        }
      ],
      "faceSize": 2992,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -2.049642740021927,
          "pitch": 0.09773694928544607,
          "rotation": 0,
          "target": "0-keller-2"
        },
        {
          "yaw": -1.4880209100708939,
          "pitch": -0.021440994145143222,
          "rotation": 0,
          "target": "2-bad"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "2-bad",
      "name": "bad",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        },
        {
          "tileSize": 512,
          "size": 4096
        }
      ],
      "faceSize": 2992,
      "initialViewParameters": {
        "yaw": -2.915935887311859,
        "pitch": 0.20715329892447265,
        "fov": 1.4717320665429083
      },
      "linkHotspots": [
        {
          "yaw": 2.7007627626630892,
          "pitch": 0.1009640182636371,
          "rotation": 0,
          "target": "3-kathedrale"
        },
        {
          "yaw": -3.0118754666412997,
          "pitch": -0.3383193219510048,
          "rotation": 0,
          "target": "4-20261214-bad"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "3-kathedrale",
      "name": "kathedrale",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        },
        {
          "tileSize": 512,
          "size": 4096
        }
      ],
      "faceSize": 2992,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -0.314068846863389,
          "pitch": 0.10342879301353314,
          "rotation": 0,
          "target": "4-20261214-bad"
        },
        {
          "yaw": 0.020963109703487248,
          "pitch": -0.031775702532016226,
          "rotation": 0,
          "target": "0-keller-2"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "4-20261214-bad",
      "name": "20261214-bad",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        },
        {
          "tileSize": 512,
          "size": 4096
        }
      ],
      "faceSize": 2992,
      "initialViewParameters": {
        "yaw": 3.1193335299167693,
        "pitch": 0.08200340551242569,
        "fov": 1.4717320665429083
      },
      "linkHotspots": [
        {
          "yaw": -3.034590424337541,
          "pitch": 0.28404776067779736,
          "rotation": 0,
          "target": "2-bad"
        }
      ],
      "infoHotspots": []
    }
  ],
  "name": "Project Title",
  "settings": {
    "mouseViewMode": "drag",
    "autorotateEnabled": false,
    "fullscreenButton": false,
    "viewControlButtons": false
  }
};
