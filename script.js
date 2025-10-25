const quizData = [
  // --- Assignment - Week 1 (Introduction to loT) ---
  {
    "id": "1.1",
    "question": "Which of the following is/are not a thing as per loT?",
    "options": ["Fan", "Light", "Refrigerator", "None of the these"],
    "correctAnswer": "None of the these",
    "topic": "Introduction to loT"
  },
  {
    "id": "1.2",
    "question": "Statement: The things in lot consist of embedded systems.",
    "options": ["True", "False"],
    "correctAnswer": "True",
    "topic": "Introduction to loT"
  },
  {
    "id": "1.3",
    "question": "Statement: IoT is one of the technologies that enable smart farms.",
    "options": ["True", "False"],
    "correctAnswer": "True",
    "topic": "Introduction to loT"
  },
  {
    "id": "1.4",
    "question": "Statement: In M2M, it is mandatory that the interactions between the machines and devices happen through a cloud computing infrastructure.",
    "options": ["True", "False"],
    "correctAnswer": "False",
    "topic": "Introduction to loT"
  },
  {
    "id": "1.5",
    "question": "Sometimes, when there is a need for the nodes to communicate directly to the Internet, _______ can be used.",
    "options": ["Sensors", "Actuators", "Tunneling", "None of these"],
    "correctAnswer": "Tunneling",
    "topic": "Introduction to loT"
  },
  {
    "id": "1.6",
    "question": "Statement: In multi-homing a node/network is connected to only two networks for improved reliability.",
    "options": ["True", "False"],
    "correctAnswer": "False",
    "topic": "Introduction to loT"
  },
  {
    "id": "1.7",
    "question": "Which of the following is/are not enablers of loT?",
    "options": ["Advancement in gene sequencing", "Nanotechnology", "Sensors", "RFID"],
    "correctAnswer": "Advancement in gene sequencing",
    "topic": "Introduction to loT"
  },
  {
    "id": "1.8",
    "question": "Statement: The decreasing number of devices in lot is expected to result in an address crunch.",
    "options": ["True", "False"],
    "correctAnswer": "False",
    "topic": "Introduction to loT"
  },
  {
    "id": "1.9",
    "question": "Why loT has become so popular?",
    "options": ["It can provide advanced level of services to the society", "It can help reduce human effort", "It can potentially make processes more efficient", "All of these"],
    "correctAnswer": "All of these",
    "topic": "Introduction to loT"
  },
  {
    "id": "1.10",
    "question": "The resolution of a sensor is the maximum change it can detect in the quantity that it is measuring.",
    "options": ["False", "True"],
    "correctAnswer": "False",
    "topic": "Introduction to loT"
  },
  {
    "id": "1.11",
    "question": "Transducer is a _______ term and includes _______",
    "options": ["special, only sensors", "special, only actuators", "collective, both sensors and actuators", "None of these"],
    "correctAnswer": "collective, both sensors and actuators",
    "topic": "Introduction to loT"
  },
  {
    "id": "1.12",
    "question": "Which of the following is/are feature/features of sensors?",
    "options": ["It is only sensitive to the measured property.", "It acts on the surrounding environment.", "Both (a) and (b)", "None of these"],
    "correctAnswer": "It is only sensitive to the measured property.",
    "topic": "Introduction to loT"
  },
  {
    "id": "1.13",
    "question": "Which of the following technologies have unified and has resulted in the evolution of loT?",
    "options": ["Low-power embedded systems", "Cloud Computing", "Machine Learning", "All of these"],
    "correctAnswer": "All of these",
    "topic": "Introduction to loT"
  },
  {
    "id": "1.14",
    "question": "What is the full form of loT?",
    "options": ["Internet of Tasks", "Internet of Things", "Internet of Tracks", "None of these"],
    "correctAnswer": "Internet of Things",
    "topic": "Introduction to loT"
  },
  {
    "id": "1.15",
    "question": "A sensor node is not made up of which of the following?",
    "options": ["Sensor/Sensors", "A processing unit", "A power unit", "None of these"],
    "correctAnswer": "None of these",
    "topic": "Introduction to loT"
  },

  // --- Assignment - Week 2 (Basics of loT Networking) ---
  {
    "id": "2.1",
    "question": "The full form of MQTT is",
    "options": ["Message Queue Telephone Transmission", "Message Query Telemetry Transport", "Message Queue Telemedicine Transport", "None of these"],
    "correctAnswer": "None of these",
    "topic": "Basics of loT Networking"
  },
  {
    "id": "2.2",
    "question": "Which of the following is NOT a method in MQTT?",
    "options": ["Break", "Stick", "Run", "All of these"],
    "correctAnswer": "All of these",
    "topic": "Basics of loT Networking"
  },
  {
    "id": "2.3",
    "question": "Which of the following is/are component/components of MQTT?",
    "options": ["Publishers", "Subscribers", "Brokers", "All of these"],
    "correctAnswer": "All of these",
    "topic": "Basics of loT Networking"
  },
  {
    "id": "2.4",
    "question": "SMQTT is an extension of MQTT which uses lightweight attribute based encryption. It has three main stages.",
    "options": ["True", "False"],
    "correctAnswer": "False",
    "topic": "Basics of loT Networking"
  },
  {
    "id": "2.5",
    "question": "The OSI model has _______ layers.",
    "options": ["6", "8", "Both (a) and (b)", "None of these"],
    "correctAnswer": "None of these",
    "topic": "Basics of loT Networking"
  },
  {
    "id": "2.6",
    "question": "The two sub-layers of CoAP are",
    "options": ["Messaging and Holding", "Messaging and Backoff", "Messaging and Teardown", "None of these"],
    "correctAnswer": "None of these",
    "topic": "Basics of loT Networking"
  },
  {
    "id": "2.7",
    "question": "What is the full form of AMQP in the context of lot protocol?",
    "options": ["Another Message Queuing Protocol", "Anchored Message Queuing Protocol", "Adjoint Message Queuing Protocol", "None of these"],
    "correctAnswer": "None of these",
    "topic": "Basics of loT Networking"
  },
  {
    "id": "2.8",
    "question": "XMPP uses the _______ architecture.",
    "options": ["Publish-subscribe", "Client-server", "Both (a) and (b)", "Neither (a) nor (b)"],
    "correctAnswer": "Client-server",
    "topic": "Basics of loT Networking"
  },
  {
    "id": "2.9",
    "question": "How many message delivery guarantee modes are there in the AMQP protocol?",
    "options": ["2", "3", "4", "None of these"],
    "correctAnswer": "3",
    "topic": "Basics of loT Networking"
  },
  {
    "id": "2.10",
    "question": "Which of the following is/are NOT an AMQP frame type?",
    "options": ["Open", "Close", "Random", "None of these"],
    "correctAnswer": "Random",
    "topic": "Basics of loT Networking"
  },
  {
    "id": "2.11",
    "question": "Statement: IEEE 802.15.5 was developed for low data rate monitoring and control applications and extended life low power communication uses.",
    "options": ["True", "False"],
    "correctAnswer": "False",
    "topic": "Basics of loT Networking"
  },
  {
    "id": "2.12",
    "question": "Which of the following is/are exchange types in AMQP?",
    "options": ["Direct", "Indirect", "Both (a) and (b)", "None of these"],
    "correctAnswer": "Direct",
    "topic": "Basics of loT Networking"
  },
  {
    "id": "2.13",
    "question": "Statement: The IEEE 802.15.4 operates in ISM band.",
    "options": ["True", "False"],
    "correctAnswer": "True",
    "topic": "Basics of loT Networking"
  },
  {
    "id": "2.14",
    "question": "The networking topologies supported in the IEEE 802.15.4 are -",
    "options": ["Only Star", "Star and Mesh", "Only Mesh", "None of these"],
    "correctAnswer": "Star and Mesh",
    "topic": "Basics of loT Networking"
  },
  {
    "id": "2.15",
    "question": "Statement: Generation of Route Requests ($RREQs$) by a LOADng Router for discovering a route to a destination is a valid operation of the LOADng routing protocol.",
    "options": ["False", "True"],
    "correctAnswer": "True",
    "topic": "Basics of loT Networking"
  },

  // --- Assignment - Week 3 (Connectivity Technologies I-II) ---
  {
    "id": "3.1",
    "question": "HART operates only in _______ GHz ISM band.",
    "options": ["2.3", "4.8", "Both (a) and (b)", "None of these"],
    "correctAnswer": "None of these",
    "topic": "Connectivity Technologies I-II"
  },
  {
    "id": "3.2",
    "question": "Statement: The HART physical layer is derived from IEEE 802.15.4 protocol and operates only in 2.5 GHz ISM band.",
    "options": ["False", "True"],
    "correctAnswer": "False",
    "topic": "Connectivity Technologies I-II"
  },
  {
    "id": "3.3",
    "question": "Statement: Each node is supervised by the application manager and it guides them on when and where to send packets.",
    "options": ["True", "False"],
    "correctAnswer": "False",
    "topic": "Connectivity Technologies I-II"
  },
  {
    "id": "3.4",
    "question": "_______ identifies channels consistently affected by interference and removes them from use.",
    "options": ["Channel hopping", "Channel aggregating", "Channel blacklisting", "Frequency aggregating"],
    "correctAnswer": "Channel blacklisting",
    "topic": "Connectivity Technologies I-II"
  },
  {
    "id": "3.5",
    "question": "Statement: The Network Manager supervises each node in the network and guides them on when and where to send packets.",
    "options": ["True", "False"],
    "correctAnswer": "True",
    "topic": "Connectivity Technologies I-II"
  },
  {
    "id": "3.6",
    "question": "Which layer of HART incorporates channel hopping and channel blacklisting?",
    "options": ["Surface Layer", "Troposphere", "Data Link Layer", "None of these"],
    "correctAnswer": "Data Link Layer",
    "topic": "Connectivity Technologies I-II"
  },
  {
    "id": "3.7",
    "question": "WirelessHART relies on _______ for its communication.",
    "options": ["Star networking", "Bus networking", "Both (a) and (b)", "None of these"],
    "correctAnswer": "None of these",
    "topic": "Connectivity Technologies I-II"
  },
  {
    "id": "3.8",
    "question": "Statement: NFC devices work on the principle of magnetic introduction.",
    "options": ["True", "False"],
    "correctAnswer": "False",
    "topic": "Connectivity Technologies I-II"
  },
  {
    "id": "3.9",
    "question": "Bluetooth technology is based on Ad-hoc technology also known as",
    "options": ["Ad-hoc meshnet", "Ad-hoc Piconets", "Ad-hoc starnet", "None of these"],
    "correctAnswer": "Ad-hoc Piconets",
    "topic": "Connectivity Technologies I-II"
  },
  {
    "id": "3.10",
    "question": "Statement: Booking in Bluetooth is the process of forming a connection between two Bluetooth devices.",
    "options": ["True", "False"],
    "correctAnswer": "False",
    "topic": "Connectivity Technologies I-II"
  },
  {
    "id": "3.11",
    "question": "Statement: Class 1 Bluetooth radios are used primarily in industrial use cases and have a range of 100 meters or 300 feet.",
    "options": ["True", "False"],
    "correctAnswer": "True",
    "topic": "Connectivity Technologies I-II"
  },
  {
    "id": "3.12",
    "question": "Zwave uses _______ topology.",
    "options": ["Ring", "Star", "Mesh", "None of these"],
    "correctAnswer": "Mesh",
    "topic": "Connectivity Technologies I-II"
  },
  {
    "id": "3.13",
    "question": "Which of the following is an OS for sensor nodes?",
    "options": ["MicroOS", "LiteOS", "TinyOS", "None of these"],
    "correctAnswer": "TinyOS",
    "topic": "Connectivity Technologies I-II"
  },
  {
    "id": "3.14",
    "question": "Statement: Selfish nodes are typified by their unwillingness to cooperate, as the protocol requires whenever there is a personal cost involved.",
    "options": ["True", "False"],
    "correctAnswer": "True",
    "topic": "Connectivity Technologies I-II"
  },
  {
    "id": "3.15",
    "question": "Dumb behavior of sensor nodes is _______ in nature (as it is dependent on the effects of the environmental conditions).",
    "options": ["Temporal", "Spatial", "Both (a) and (b)", "None of these"],
    "correctAnswer": "Temporal",
    "topic": "Connectivity Technologies I-II"
  },

  // --- Assignment - Week 4 (Sensor Networks III-V) ---
  {
    "id": "4.1",
    "question": "If transmission range > 2 * sensing range,",
    "options": ["Coverage implies connectivity", "Coverage implies greater coverage", "Both (a) and (b)", "None of these"],
    "correctAnswer": "None of these",
    "topic": "Sensor Networks III-V"
  },
  {
    "id": "4.2",
    "question": "What is the full form of AUV in the context of mobile wireless sensor networks?",
    "options": ["Aerial and Underwater Vehicle", "Ambient and Underprivileged Vehicle", "Astronomical Underwater Vehicle", "None of these"],
    "correctAnswer": "None of these",
    "topic": "Sensor Networks III-V"
  },
  {
    "id": "4.3",
    "question": "Statement: Agricultural intrusion detection uses NFC sensors.",
    "options": ["True", "False"],
    "correctAnswer": "False",
    "topic": "Sensor Networks III-V"
  },
  {
    "id": "4.4",
    "question": "The objective of coverage in WSN is to use a _______ number of sensors and _______ the network lifetime.",
    "options": ["minimum, minimize", "maximum, minimize,", "maximum, maximize", "None of these"],
    "correctAnswer": "None of these",
    "topic": "Sensor Networks III-V"
  },
  {
    "id": "4.5",
    "question": "WSN in agriculture uses what for processing?",
    "options": ["Microprocessor", "Microcontroller", "Both (a) and (b)", "None of these"],
    "correctAnswer": "Microcontroller",
    "topic": "Sensor Networks III-V"
  },
  {
    "id": "4.6",
    "question": "Which of the following is/are options for communication among nanodevices?",
    "options": ["Electromagnetic", "Molecular", "Both (a) and (b)", "None of these"],
    "correctAnswer": "Both (a) and (b)",
    "topic": "Sensor Networks III-V"
  },
  {
    "id": "4.7",
    "question": "Statement: Voluntary Sensing allows distributed sensing carried by humans and the goal is not just to collect data but to allow the common people to assess and share the knowledge.",
    "options": ["False", "True"],
    "correctAnswer": "False",
    "topic": "Sensor Networks III-V"
  },
  {
    "id": "4.8",
    "question": "Statement: UAV networks use a ring topology.",
    "options": ["True", "False"],
    "correctAnswer": "False",
    "topic": "Sensor Networks III-V"
  },
  {
    "id": "4.9",
    "question": "In multi-UAV networks, the scalability is",
    "options": ["Low", "Very Low", "Poor", "None of these"],
    "correctAnswer": "None of these",
    "topic": "Sensor Networks III-V"
  },
  {
    "id": "4.10",
    "question": "Single UAV system uses _______ antenna.",
    "options": ["Uni-directional", "Omni-directional", "Both (a) and (b)", "None of these"],
    "correctAnswer": "Omni-directional",
    "topic": "Sensor Networks III-V"
  },
  {
    "id": "4.11",
    "question": "Which of the following is/are constraint/constraints of UAV network?",
    "options": ["Infrequent link breakages", "Malfunction", "Both (a) and (b)", "None of these"],
    "correctAnswer": "Malfunction",
    "topic": "Sensor Networks III-V"
  },
  {
    "id": "4.12",
    "question": "Low-end sensor nodes are",
    "options": ["Whose deployment has high density in order to increase network lifetime and survivability.", "Who perform basic functions such as data aggregation, auto configuration, and power saving.", "Both (a) and (b)", "None of these"],
    "correctAnswer": "Both (a) and (b)",
    "topic": "Sensor Networks III-V"
  },
  {
    "id": "4.13",
    "question": "Statement: FANETs are flying ad hoc networks.",
    "options": ["True", "False"],
    "correctAnswer": "True",
    "topic": "Sensor Networks III-V"
  },
  {
    "id": "4.14",
    "question": "Statement: SCADA is designed for isolated systems using proprietary solutions, whereas M2M is designed for cross-platform integration.",
    "options": ["True", "False"],
    "correctAnswer": "True",
    "topic": "Sensor Networks III-V"
  },
  {
    "id": "4.15",
    "question": "Statement: Low-end sensor nodes are static, energy-hungry, and complex.",
    "options": ["True", "False"],
    "correctAnswer": "False",
    "topic": "Sensor Networks III-V"
  },

  // --- Assignment - Week 5 (Interoperability & Hardware I-IV) ---
  {
    "id": "5.1",
    "question": "Why interoperability in IoT is an issue?",
    "options": ["loT nodes are heterogeneous hence they communicate in different protocols", "loT nodes are homogeneous and communicate with the same protocol", "lot nodes do not communicate.", "IoT nodes are small."],
    "correctAnswer": "loT nodes are heterogeneous hence they communicate in different protocols",
    "topic": "Interoperability & Hardware I-IV"
  },
  {
    "id": "5.2",
    "question": "UNSPSC provides a solution for which of the following?",
    "options": ["Manufacturing", "Supply Chain", "Classification", "Communication"],
    "correctAnswer": "Classification",
    "topic": "Interoperability & Hardware I-IV"
  },
  {
    "id": "5.3",
    "question": "Arduino development boards are equipped with micro-controller processors which are _______ with respect to their hardware configurations.",
    "options": ["closed source", "open source", "forward source", "up sourced"],
    "correctAnswer": "open source",
    "topic": "Interoperability & Hardware I-IV"
  },
  {
    "id": "5.4",
    "question": "Translation of inter-device communication forms an important part in solving device interoperability.",
    "options": ["True", "False"],
    "correctAnswer": "True",
    "topic": "Interoperability & Hardware I-IV"
  },
  {
    "id": "5.5",
    "question": "With respect to the different wireless communication protocols such as Zigbee, Bluetooth, GPRS, 6LoWPAN and WiFi, which of the following terms can be associated with?",
    "options": ["Homogeneity", "Heterogeneity", "Self Service", "All of the given"],
    "correctAnswer": "Heterogeneity",
    "topic": "Interoperability & Hardware I-IV"
  },
  {
    "id": "5.6",
    "question": "Which among the following are valid Arduino datatypes?",
    "options": ["byte", "char", "Boolean", "All of the given"],
    "correctAnswer": "All of the given",
    "topic": "Interoperability & Hardware I-IV"
  },
  {
    "id": "5.7",
    "question": "What is the purpose of the delay() function in Arduino programming?",
    "options": ["To speed up the execution", "To terminate the program", "To reset all parameters", "To make the program go to sleep for a certain duration."],
    "correctAnswer": "To make the program go to sleep for a certain duration.",
    "topic": "Interoperability & Hardware I-IV"
  },
  {
    "id": "5.8",
    "question": "Consider the following Arduino code snippet: String str = \"Hello World\"; String ptr = str.ToUpperCase(); What will be the value of String ptr?",
    "options": ["HelloWorld", "helloworld", "HELLOWORLD", "WORLDHELLO"],
    "correctAnswer": "HELLOWORLD",
    "topic": "Interoperability & Hardware I-IV"
  },
  {
    "id": "5.9",
    "question": "What does the following code snippet do in interfacing a servo motor with the Arduino MEGA board? int servoPin = 12;",
    "options": ["Declares pin for connecting servo motor", "Declares pin for providing power to MEGA board", "Declares pin for Ground supply for servo motor", "None of these"],
    "correctAnswer": "Declares pin for connecting servo motor",
    "topic": "Interoperability & Hardware I-IV"
  },
  {
    "id": "5.10",
    "question": "Statement: \"The \"Verify\" option in the Arduino IDE checks the code for compilation errors.\"",
    "options": ["True", "False"],
    "correctAnswer": "True",
    "topic": "Interoperability & Hardware I-IV"
  },
  {
    "id": "5.11",
    "question": "The tool used to select a particular COM port for connecting Arduino to a serial connector is called a sketch.",
    "options": ["True", "False"],
    "correctAnswer": "False",
    "topic": "Interoperability & Hardware I-IV"
  },
  {
    "id": "5.12",
    "question": "In general, with respect to any sensor that can be connected to an Arduino board, which of the following is correct?",
    "options": ["The sensor has infinite number of connecting pins", "The sensor will have at least 3 pins (1 Vcc, 1 GND and 1 Data pin)", "The sensor need not connect to the Arduino board.", "The sensor will always have exactly 5 pins."],
    "correctAnswer": "The sensor will have at least 3 pins (1 Vcc, 1 GND and 1 Data pin)",
    "topic": "Interoperability & Hardware I-IV"
  },
  {
    "id": "5.13",
    "question": "You connect the +Vcc PIN of a sensor with which of the corresponding PIN of Arduino board.",
    "options": ["3V", "GND", "PIN A5", "PIN CTX"],
    "correctAnswer": "3V",
    "topic": "Interoperability & Hardware I-IV"
  },
  {
    "id": "5.14",
    "question": "Servo is a type of",
    "options": ["Sensor", "Actuator", "Modifier", "Pacifier"],
    "correctAnswer": "Actuator",
    "topic": "Interoperability & Hardware I-IV"
  },
  {
    "id": "5.15",
    "question": "While uploading a sketch to an Arduino board, which of the following should be checked?",
    "options": ["Board", "Serial Port", "Both Board and Serial Port", "Neither Board nor Serial Port."],
    "correctAnswer": "Both Board and Serial Port",
    "topic": "Interoperability & Hardware I-IV"
  },

  // --- Assignment - Week 6 (Python & Raspberry Pi I-III) ---
  {
    "id": "6.1",
    "question": "Python programming language can be easily interfaced with different IoT hardware?",
    "options": ["True", "False"],
    "correctAnswer": "True",
    "topic": "Python & Raspberry Pi I-III"
  },
  {
    "id": "6.2",
    "question": "Consider the following Python instruction: aa, bb, cc = 34, [12,23,34], 56.89. Is the above a valid Python instruction?",
    "options": ["Yes", "No"],
    "correctAnswer": "Yes",
    "topic": "Python & Raspberry Pi I-III"
  },
  {
    "id": "6.3",
    "question": "Which of the following is a valid conditional construct instruction in Python?",
    "options": ["else-if", "elif", "ellif", "ele"],
    "correctAnswer": "elif",
    "topic": "Python & Raspberry Pi I-III"
  },
  {
    "id": "6.4",
    "question": "Consider the following Python code snippet. Assume Python v3. with open(\"hello.txt\", \"w+\") as f: f.write(\"I am learning Python programming\") f.seek(0) lines = f.readline() result=lines[2] print(result)",
    "options": ["'l am'", "'l'", "'a'", "'am'"],
    "correctAnswer": "'a'",
    "topic": "Python & Raspberry Pi I-III"
  },
  {
    "id": "6.5",
    "question": "Which of the following is a mode to open a file in Python?",
    "options": ["Read mode", "Write mode", "Append mode", "All of these"],
    "correctAnswer": "All of these",
    "topic": "Python & Raspberry Pi I-III"
  },
  {
    "id": "6.6",
    "question": "What does the following line of code do? GPIO.output(11,True)",
    "options": ["Sets GPIO 11 as output pin", "Turns on GPIO pin 11", "Neither (a) nor (b)", "Both (a) and (b)"],
    "correctAnswer": "Turns on GPIO pin 11",
    "topic": "Python & Raspberry Pi I-III"
  },
  {
    "id": "6.7",
    "question": "What is the utility of the 'pip' instruction with respect to Python programming?",
    "options": ["To act as a package installer", "To delete the Python version", "To change from Python v2 to v3", "None of the given"],
    "correctAnswer": "To act as a package installer",
    "topic": "Python & Raspberry Pi I-III"
  },
  {
    "id": "6.8",
    "question": "Suppose you have used the sock.bind(server_address) while writing programs with sockets in Python. With respect to this, which among the following is a valid initialization of the server_address object?",
    "options": ["(1223,1223)", "('10.12.56.34',1223)", "('12.56.78.221', '10.12.34.56')", "(1223, '67.34.56.7789')"],
    "correctAnswer": "('10.12.56.34',1223)",
    "topic": "Python & Raspberry Pi I-III"
  },
  {
    "id": "6.9",
    "question": "Where do you store the image file of the Raspberry Pi OS before using it to execute the OS on the Pi?",
    "options": ["Over the cloud", "Directly on the Pi motherboard", "Inside a memory card attached to the Pi", "OS is installed through wireless means"],
    "correctAnswer": "Inside a memory card attached to the Pi",
    "topic": "Python & Raspberry Pi I-III"
  },
  {
    "id": "6.10",
    "question": "With which of the following remote access mechanism can you access a Raspberry Pi from your laptop computer?",
    "options": ["ssp", "ssh", "ssj", "ssd"],
    "correctAnswer": "ssh",
    "topic": "Python & Raspberry Pi I-III"
  },
  {
    "id": "6.11",
    "question": "Fill in the blanks. Raspberry Pi 3 Model B has a GPU support of",
    "options": ["400 MHz video core IV", "250 MHz video core IV", "Quad cortex A53@1.2GHz", "ARM 11 @ 1 GHz"],
    "correctAnswer": "400 MHz video core IV",
    "topic": "Python & Raspberry Pi I-III"
  },
  {
    "id": "6.12",
    "question": "What is the data type of the variable Ls in the following piece of Python code? $Ls=\{1:2,3:4,5:6,7:8\}$",
    "options": ["dictionary", "list", "tuple", "All of these"],
    "correctAnswer": "dictionary",
    "topic": "Python & Raspberry Pi I-III"
  },
  {
    "id": "6.13",
    "question": "Consider the image as given below. Which among the following component is highlighted within the red box in the image?",
    "options": ["Raspberri Pi", "Raspbian", "Raspberry Pi Camera", "GPIO pins"],
    "correctAnswer": "Raspberry Pi Camera",
    "topic": "Python & Raspberry Pi I-III"
  },
  {
    "id": "6.14",
    "question": "Relay is a type of actuator which can be used with Arduino but not with Raspberry Pi.",
    "options": ["True", "False"],
    "correctAnswer": "False",
    "topic": "Python & Raspberry Pi I-III"
  },
  {
    "id": "6.15",
    "question": "Statement: Python allows us to only read files. Writing to files is not possible.",
    "options": ["True", "False"],
    "correctAnswer": "False",
    "topic": "Python & Raspberry Pi I-III"
  },

  // --- Assignment - Week 7 (Data Handling & SDN) ---
  {
    "id": "7.1",
    "question": "A Raspberry Pi can read data from a sensor but cannot send it over to a remote server for further processing.",
    "options": ["True", "False"],
    "correctAnswer": "False",
    "topic": "Data Handling & SDN"
  },
  {
    "id": "7.2",
    "question": "In Python socket programming, with respect to the sock.bind(server_address) function, which among the following does the variable server_address contain?",
    "options": ["IP address of destination", "Port number of destination server", "Neither IP address nor port number of destination server", "Both IP address and port number of destination server"],
    "correctAnswer": "Both IP address and port number of destination server",
    "topic": "Data Handling & SDN"
  },
  {
    "id": "7.3",
    "question": "In Python matplotlib, in order to display the graphical plot on a terminal, the command plt.plot() is used in conjunction with which of the following?",
    "options": ["plt.plt()", "plt.show()", "plt.xtics()", "plt.axes()"],
    "correctAnswer": "plt.show()",
    "topic": "Data Handling & SDN"
  },
  {
    "id": "7.4",
    "question": "Observe the code very carefully. Will the code plot the desired parabola?",
    "options": ["Yes", "No"],
    "correctAnswer": "No",
    "topic": "Data Handling & SDN"
  },
  {
    "id": "7.5",
    "question": "With respect to the above Question (Question 4), which the must be added to make the code display the parabola?",
    "options": ["Nothing, the code works fine", "plt.xtics() method", "plt.plot() method.", "plt.setfigure() method"],
    "correctAnswer": "plt.plot() method.",
    "topic": "Data Handling & SDN"
  },
  {
    "id": "7.6",
    "question": "In Python, suppose that that string text = 'lt^is my#birthday!! am*Happy'. What will the output of the following instruction data = text.split(' ') print(data[1])",
    "options": ["It^is my#birthday! am*Happy", "my#birthday!!", "am Happy", "It^is"],
    "correctAnswer": "my#birthday!!",
    "topic": "Data Handling & SDN"
  },
  {
    "id": "7.7",
    "question": "Consider the same text again text = 'It^is my#birthday! am*Happy'. Now consider the following instructions. What will be the output? data = text.split('r') print(data[1].split('bi'))",
    "options": ["my#birth", "Happy", "thday!l am Happy", "It^is"],
    "correctAnswer": "thday!l am Happy",
    "topic": "Data Handling & SDN"
  },
  {
    "id": "7.8",
    "question": "With respect to SDN for lot what does 'end-devices' in the phrase 'control for end-devices' mean?",
    "options": ["SDN Controllers", "SDN Switches", "Sensors and Actuators", "Database"],
    "correctAnswer": "Sensors and Actuators",
    "topic": "Data Handling & SDN"
  },
  {
    "id": "7.9",
    "question": "A Network Operating System (NOS) resides in which of the following logical plane?",
    "options": ["Application Plane", "Control Plane", "Data Plane", "Both Data Plane as well as Application Plane"],
    "correctAnswer": "Control Plane",
    "topic": "Data Handling & SDN"
  },
  {
    "id": "7.10",
    "question": "Consider the figure of the network as given below. Which of the following network topologies does this figure relate to?",
    "options": ["Ring topology", "Bus topology", "Mesh topology", "Tree topology"],
    "correctAnswer": "Mesh topology",
    "topic": "Data Handling & SDN"
  },
  {
    "id": "7.11",
    "question": "With respect to the same figure (given below), what does the blue directional dotted arrows from the controller to the switches represent?",
    "options": ["Northbound API", "Southbound API.", "Eastbound API", "Westbound API"],
    "correctAnswer": "Southbound API.",
    "topic": "Data Handling & SDN"
  },
  {
    "id": "7.12",
    "question": "Consider the following figure below. To which issue of SDN does this particular figure can be related to?",
    "options": ["Controller placement issue", "Flow Rule placement issue", "Hardware placement issue", "Analysis placement issue"],
    "correctAnswer": "Flow Rule placement issue",
    "topic": "Data Handling & SDN"
  },
  {
    "id": "7.13",
    "question": "Which among the following is the most suitable utility of Mininet?",
    "options": ["To act as a virtual sensor", "To provide a simulation environment for SDN with OpenFlow", "To act as a generic antenna simulator", "To perform load testing and analysis."],
    "correctAnswer": "To provide a simulation environment for SDN with OpenFlow",
    "topic": "Data Handling & SDN"
  },
  {
    "id": "7.14",
    "question": "Control of end devices such as sensors and actuators do not form a use-case for Software Defined IoT.",
    "options": ["True", "False"],
    "correctAnswer": "False",
    "topic": "Data Handling & SDN"
  },
  {
    "id": "7.15",
    "question": "With respect to packet delivery ratio, which of the following is true?",
    "options": ["WSN outperforms Soft-WSN", "Soft-WSN outperforms WSN", "Neither of Soft-WSN and WSN outperform each other", "No relation between Soft-WSN and WSN"],
    "correctAnswer": "Soft-WSN outperforms WSN",
    "topic": "Data Handling & SDN"
  },

  // --- Assignment - Week 8 (SDN, Virtualization & Cloud) ---
  {
    "id": "8.1",
    "question": "Which of the following is true with respect to Network Virtualization?",
    "options": ["It abstracts the virtual network on a physical network", "It abstracts the physical network on a virtual network.", "It is essentially a collection of physical SDN routers", "Network virtualization is a non-existent concept."],
    "correctAnswer": "It abstracts the physical network on a virtual network.",
    "topic": "SDN, Virtualization & Cloud"
  },
  {
    "id": "8.2",
    "question": "For rule placement at the edge with respect to Software Defined loT, which of the following is a critical issue that is required to be addressed?",
    "options": ["Existence of lot nodes", "Data through routers", "Mobility of end users and nodes.", "None of the given."],
    "correctAnswer": "Mobility of end users and nodes.",
    "topic": "SDN, Virtualization & Cloud"
  },
  {
    "id": "8.3",
    "question": "Which cloud service model allows users to deploy and control their own software, including operating systems, while the provider manages the infrastructure?",
    "options": ["SaaS", "PaaS", "IaaS", "DBaaS"],
    "correctAnswer": "IaaS",
    "topic": "SDN, Virtualization & Cloud"
  },
  {
    "id": "8.4",
    "question": "Which of the following is NOT a characteristic of Platform-as-a-Service (PaaS)?",
    "options": ["Provides tools for application deployment", "Requires users to manage the virtual machines", "Offers elastic scaling of applications", "Simplifies development by abstracting the infrastructure"],
    "correctAnswer": "Requires users to manage the virtual machines",
    "topic": "SDN, Virtualization & Cloud"
  },
  {
    "id": "8.5",
    "question": "Which essential characteristic of cloud computing refers to the ability of resources to be scaled up or down automatically?",
    "options": ["Resource pooling", "Broad network access", "Elasticity", "None of the given"],
    "correctAnswer": "Elasticity",
    "topic": "SDN, Virtualization & Cloud"
  },
  {
    "id": "8.6",
    "question": "An organization A wants to deploy a cloud infrastructure, whereby it wants to push majority of the data to a cloud whose servers can be situated anywhere within the globe, but it wants certain private data to be pushed only to cloud servers that are present on-premise and are accessible by only authenticated members of the organization. In this context which among the following deployment model should be used?",
    "options": ["Private Cloud", "Public Cloud", "Hybrid Cloud", "Any of these"],
    "correctAnswer": "Hybrid Cloud",
    "topic": "SDN, Virtualization & Cloud"
  },
  {
    "id": "8.7",
    "question": "A Private Cloud deployment model cannot provide IaaS but can provide PaaS.",
    "options": ["False", "True"],
    "correctAnswer": "False",
    "topic": "SDN, Virtualization & Cloud"
  },
  {
    "id": "8.8",
    "question": "What is the primary function of a Light Virtual Access Point (LVAP) in the ODIN architecture for SDN-based loT?",
    "options": ["Acts as a firewall between user devices and access points", "Enables virtualization of Wi-Fi APs for per-client network control", "Encrypts user traffic before forwarding to the cloud", "Controls routing at the backbone of the network"],
    "correctAnswer": "Enables virtualization of Wi-Fi APs for per-client network control",
    "topic": "SDN, Virtualization & Cloud"
  },
  {
    "id": "8.9",
    "question": "With respect to Virtualization, if one VM runs on a hypervisor, another VM is unable to use the hypervisor.?",
    "options": ["True", "False"],
    "correctAnswer": "False",
    "topic": "SDN, Virtualization & Cloud"
  },
  {
    "id": "8.10",
    "question": "Through which of the following cloud service model, do you use an image editing application without explicitly installing the said application on your local system?",
    "options": ["SaaS", "PaaS", "IaaS", "DaaS"],
    "correctAnswer": "SaaS",
    "topic": "SDN, Virtualization & Cloud"
  },
  {
    "id": "8.11",
    "question": "Which of the following best defines 'measured service' in cloud computing?",
    "options": ["Cloud resources are billed only annually", "Users must request reports manually for resource usage", "Cloud systems automatically control and optimize resources based on metering", "None of the given"],
    "correctAnswer": "Cloud systems automatically control and optimize resources based on metering",
    "topic": "SDN, Virtualization & Cloud"
  },
  {
    "id": "8.12",
    "question": "With respect to Cloud security, which of the following is expected to have a higher level of security than the other in a very generic sense, on the assumption that on-premise data storage generally is more secure than off-premise data storage.",
    "options": ["Public Cloud", "Private Cloud"],
    "correctAnswer": "Private Cloud",
    "topic": "SDN, Virtualization & Cloud"
  },
  {
    "id": "8.13",
    "question": "Data security and client authentication is an issue in which of the following cloud service models?",
    "options": ["SaaS", "SaaS and PaaS", "IaaS", "All of them"],
    "correctAnswer": "All of them",
    "topic": "SDN, Virtualization & Cloud"
  },
  {
    "id": "8.14",
    "question": "In cloud computing, the users have specific knowledge about the exact physical location of the computing hardware with respect to the cloud services.",
    "options": ["True", "False"],
    "correctAnswer": "False",
    "topic": "SDN, Virtualization & Cloud"
  },
  {
    "id": "8.15",
    "question": "GreenCloud implementation focuses most on which of the following aspects?",
    "options": ["Scalability", "Energy", "Reversibility", "Computation"],
    "correctAnswer": "Energy",
    "topic": "SDN, Virtualization & Cloud"
  },

  // --- Assignment - Week 9 (Sensor-Cloud & Fog Computing) ---
  {
    "id": "9.1",
    "question": "Fog is the layer between which two layers?",
    "options": ["Application and Presentation", "Network and Transport", "Cloud and loT", "Transport and Session"],
    "correctAnswer": "Cloud and loT",
    "topic": "Sensor-Cloud & Fog Computing"
  },
  {
    "id": "9.2",
    "question": "Which of the following is/are the actors in sensor-cloud?",
    "options": ["Users", "Sensor-owner", "SCSP", "All of the above"],
    "correctAnswer": "All of the above",
    "topic": "Sensor-Cloud & Fog Computing"
  },
  {
    "id": "9.3",
    "question": "Which of the following are considered key limitations of Wireless Sensor Networks (WSNs)?",
    "options": ["Cost of sensor nodes", "Physical deployment of sensors", "Both a and b", "Neither a nor b"],
    "correctAnswer": "Both a and b",
    "topic": "Sensor-Cloud & Fog Computing"
  },
  {
    "id": "9.4",
    "question": "Which of the following takes the decision whether the data should be provided directly to the end user or is it required to re-cache the data from external cache?",
    "options": ["User cache", "Sensor cache", "External cache", "Internal Cache"],
    "correctAnswer": "Internal Cache",
    "topic": "Sensor-Cloud & Fog Computing"
  },
  {
    "id": "9.5",
    "question": "Fill in the blanks. The _______ extends the cloud nearer the lot devices.",
    "options": ["Sensors", "Fogging", "Neither a nor b", "Both a and b"],
    "correctAnswer": "Fogging",
    "topic": "Sensor-Cloud & Fog Computing"
  },
  {
    "id": "9.6",
    "question": "Which of the following is/are the types of data with respect to sensitivity.",
    "options": ["Time-sensitive", "Less time-sensitive", "Not time-sensitive", "All of these"],
    "correctAnswer": "All of these",
    "topic": "Sensor-Cloud & Fog Computing"
  },
  {
    "id": "9.7",
    "question": "Who coined the term Fog computing?",
    "options": ["IBM", "CISCO", "Both a and b", "Neither a nor b"],
    "correctAnswer": "CISCO",
    "topic": "Sensor-Cloud & Fog Computing"
  },
  {
    "id": "9.8",
    "question": "What of the following is an advantage of fog computing?",
    "options": ["Anywhere deployability", "Mobility", "Both a and b", "Neither a nor b"],
    "correctAnswer": "Both a and b",
    "topic": "Sensor-Cloud & Fog Computing"
  },
  {
    "id": "9.9",
    "question": "State True or False. Openstack is an open-source software.",
    "options": ["True", "False"],
    "correctAnswer": "True",
    "topic": "Sensor-Cloud & Fog Computing"
  },
  {
    "id": "9.10",
    "question": "To what are the fog nodes connected to?",
    "options": ["loT devices", "Cloud", "Neither a nor b", "Both a and b"],
    "correctAnswer": "Both a and b",
    "topic": "Sensor-Cloud & Fog Computing"
  },
  {
    "id": "9.11",
    "question": "Which of the following reduces danger and increases output?",
    "options": ["Static analysis", "Static decision making", "Both a and b", "Neither a nor b"],
    "correctAnswer": "Neither a nor b",
    "topic": "Sensor-Cloud & Fog Computing"
  },
  {
    "id": "9.12",
    "question": "Fill in the blanks. Fog computing is an intermediate layer between _______ and _______",
    "options": ["Dew and devices", "Cloud and devices", "Cloud and server", "None of these"],
    "correctAnswer": "Cloud and devices",
    "topic": "Sensor-Cloud & Fog Computing"
  },
  {
    "id": "9.13",
    "question": "Unnecessary sensing causes energy consumption.",
    "options": ["True", "False"],
    "correctAnswer": "True",
    "topic": "Sensor-Cloud & Fog Computing"
  },
  {
    "id": "9.14",
    "question": "Which of the following is used by the fog applications to increase the speed of service accessibility?",
    "options": ["Low power", "Good network connection", "Accelerators", "Analytics"],
    "correctAnswer": "Accelerators",
    "topic": "Sensor-Cloud & Fog Computing"
  },
  {
    "id": "9.15",
    "question": "Fill in the blank. The concept of _______ enables physical hardware to be shared among multiple entities.",
    "options": ["Hardware virtualization", "Software virtualization", "Module virtualization", "All of these"],
    "correctAnswer": "Hardware virtualization",
    "topic": "Sensor-Cloud & Fog Computing"
  },

  // --- Assignment - Week 10 (Smart Applications) ---
  {
    "id": "10.1",
    "question": "DLNA (used in HAN standards) expands to:",
    "options": ["Digital Lifestyle Network Alliance", "Digital Living Network Alliance", "Digital Lifestyle Network Algorithm", "None of these"],
    "correctAnswer": "Digital Living Network Alliance",
    "topic": "Smart Applications"
  },
  {
    "id": "10.2",
    "question": "Which property best characterizes V2X?",
    "options": ["Restricted to a single source", "Distributed architecture", "Both a and b", "Neither a nor b"],
    "correctAnswer": "Distributed architecture",
    "topic": "Smart Applications"
  },
  {
    "id": "10.3",
    "question": "Which set correctly captures smart-home functionality?",
    "options": ["Health monitoring only", "Security only", "Both health monitoring and security", "Neither"],
    "correctAnswer": "Both health monitoring and security",
    "topic": "Smart Applications"
  },
  {
    "id": "10.4",
    "question": "Which are valid types of sensing?",
    "options": ["Stationary", "Mobile", "Both a and b", "None of these"],
    "correctAnswer": "Both a and b",
    "topic": "Smart Applications"
  },
  {
    "id": "10.5",
    "question": "Which layers are part of the Zigbee stack?",
    "options": ["Physical and transport", "MAC and transport", "Network and MAC", "Transport and MAC"],
    "correctAnswer": "Network and MAC",
    "topic": "Smart Applications"
  },
  {
    "id": "10.6",
    "question": "Smart parking primarily reduces traffic _______",
    "options": ["mobility", "area", "analysis", "congestion"],
    "correctAnswer": "congestion",
    "topic": "Smart Applications"
  },
  {
    "id": "10.7",
    "question": "About Home Area Network (HAN), consider: I) Multi-protocol gateway bridges non-IP to IP. II) Wired HAN is low cost. III) Wireless HAN makes implementation easy. Which of these is correct?",
    "options": ["Only I", "I and II only", "I and III only", "I, II, and III"],
    "correctAnswer": "I, II, and III",
    "topic": "Smart Applications"
  },
  {
    "id": "10.8",
    "question": "Which statements about smart health are true? I) Low-cost and portable II) Allows remote check-ups and diagnosis III) Effortless health monitoring",
    "options": ["I only", "II only", "I, II, and III", "None of these"],
    "correctAnswer": "I, II, and III",
    "topic": "Smart Applications"
  },
  {
    "id": "10.9",
    "question": "Phases of Intelligent Connected Vehicle (ICV) development include:",
    "options": ["Based on 2G", "Based on 4G LTE", "Both a and b", "None of these"],
    "correctAnswer": "Both a and b",
    "topic": "Smart Applications"
  },
  {
    "id": "10.10",
    "question": "In the Ad-hoc domain of VANET, vehicles are:",
    "options": ["Stationary", "Mobile", "Fixed to RSUs only", "None of these"],
    "correctAnswer": "Mobile",
    "topic": "Smart Applications"
  },
  {
    "id": "10.11",
    "question": "Domains of VANET include:",
    "options": ["In-vehicle and ad-hoc", "Ad-hoc and data center", "Data center", "None of these"],
    "correctAnswer": "In-vehicle and ad-hoc",
    "topic": "Smart Applications"
  },
  {
    "id": "10.12",
    "question": "At which data fusion stage are multiple classifier outputs combined?",
    "options": ["Pixel level", "Feature level", "Signal level", "Decision level"],
    "correctAnswer": "Decision level",
    "topic": "Smart Applications"
  },
  {
    "id": "10.13",
    "question": "The Body & Brain Architecture consists of how many layers?",
    "options": ["1", "2", "3", "4"],
    "correctAnswer": "3",
    "topic": "Smart Applications"
  },
  {
    "id": "10.14",
    "question": "Which statement about smart home infrastructure is correct?",
    "options": ["It cannot include wireless devices.", "It may include wired and/or wireless devices.", "It must be wireless-only.", "None of these"],
    "correctAnswer": "It may include wired and/or wireless devices.",
    "topic": "Smart Applications"
  },
  {
    "id": "10.15",
    "question": "Intelligent Connected Vehicles (ICV) communication is based on:",
    "options": ["Dedicated Short Range Communication", "Directed Short Range Communication", "Dedicated Small Range Communication", "All of these"],
    "correctAnswer": "Dedicated Short Range Communication",
    "topic": "Smart Applications"
  },

  // --- Assignment - Week 11 (Smart Grids & IIoT) ---
  {
    "id": "11.1",
    "question": "What are some of the other names of the smart grids?",
    "options": ["Energy internet", "Electricity with a hand", "Electrolyte", "All of these"],
    "correctAnswer": "Energy internet",
    "topic": "Smart Grids & IIoT"
  },
  {
    "id": "11.2",
    "question": "Which of the following is not done in traditional electrical grids?",
    "options": ["Manual energy monitoring", "Unidirectional energy distribution", "Distributed power plants", "Unidirectional communication"],
    "correctAnswer": "Distributed power plants",
    "topic": "Smart Grids & IIoT"
  },
  {
    "id": "11.3",
    "question": "Which of the following is a benefit associated with smart grids for customers?",
    "options": ["Reduced transmission of electricity", "Higher electricity rates", "Less security", "Different pricing options"],
    "correctAnswer": "Different pricing options",
    "topic": "Smart Grids & IIoT"
  },
  {
    "id": "11.4",
    "question": "Fill in the blank. _______ samples voltage and current with a fixed sample rate at the installed location.",
    "options": ["PEVS", "DAUS", "PMUS", "None of these"],
    "correctAnswer": "PMUS",
    "topic": "Smart Grids & IIoT"
  },
  {
    "id": "11.5",
    "question": "Which of the following statements are true about MDMSS? Statement I: Decide the price per unit energy to be paid by the customers. Statement II: Handled by the energy service providers. Statement III: Aggregate the energy consumption or energy request of certain geographical area",
    "options": ["Statements I and II", "Statements I and III", "Statements II and III", "Statements I, II and III"],
    "correctAnswer": "Statements I and II",
    "topic": "Smart Grids & IIoT"
  },
  {
    "id": "11.6",
    "question": "Which of the following aggregate the energy consumption or energy request of a certain geographical area?",
    "options": ["DAUS", "Meter Data Management System", "Buffer", "None of these"],
    "correctAnswer": "DAUS",
    "topic": "Smart Grids & IIoT"
  },
  {
    "id": "11.7",
    "question": "Which of the following statements are true about Dynamic System Attacks? Statement I: Replay attacks compromises sensors and monitors their outputs. Statement II: D-DIA can lead to a system collapse. Statement III: Covert attack is a closed loop version of replay attacks.",
    "options": ["Statements I and II", "Statements I and III", "Statements II and III", "Statement I, II and III"],
    "correctAnswer": "Statement I, II and III",
    "topic": "Smart Grids & IIoT"
  },
  {
    "id": "11.8",
    "question": "Fill in the blank. _______ is performed by compromising the availability of the grid component.",
    "options": ["Gateway", "Data injection attacks", "AMH", "Denial of service"],
    "correctAnswer": "Denial of service",
    "topic": "Smart Grids & IIoT"
  },
  {
    "id": "11.9",
    "question": "Fill in the blank. _______ is a primary challenge in lloT.",
    "options": ["Worker health and safety", "Optimised operations", "Integrate existing infrastructure into new lloT infrastructure", "Regulatory compliance"],
    "correctAnswer": "Integrate existing infrastructure into new lloT infrastructure",
    "topic": "Smart Grids & IIoT"
  },
  {
    "id": "11.10",
    "question": "Fill in the blank. _______ is based on a wrap and re-use approach.",
    "options": ["AoT", "POT", "Toll", "Ilot"],
    "correctAnswer": "Ilot",
    "topic": "Smart Grids & IIoT"
  },
  {
    "id": "11.11",
    "question": "Mechanized production is a part of the 4th Industrial Revolution.",
    "options": ["True", "False"],
    "correctAnswer": "False",
    "topic": "Smart Grids & IIoT"
  },
  {
    "id": "11.12",
    "question": "Which of the following happened in the 3rd Revolution?",
    "options": ["Mass production", "loT", "Mechanized production", "None of these"],
    "correctAnswer": "None of these",
    "topic": "Smart Grids & IIoT"
  },
  {
    "id": "11.13",
    "question": "Which of the following is not a vulnerability of Smart Grid?",
    "options": ["Integrity", "Physical threats", "Dynamic system attacks", "None of these"],
    "correctAnswer": "None of these",
    "topic": "Smart Grids & IIoT"
  },
  {
    "id": "11.14",
    "question": "Big data is characterized by 7 Vs.",
    "options": ["True", "False"],
    "correctAnswer": "True",
    "topic": "Smart Grids & IIoT"
  },
  {
    "id": "11.15",
    "question": "What is the Flow of data?",
    "options": ["Acquisition>Generation>Storage>Analysis", "Generation>Storage>Analysis>Acquisition", "Generation>Acquisition>Storage>Analysis", "None of these"],
    "correctAnswer": "Generation>Acquisition>Storage>Analysis",
    "topic": "Smart Grids & IIoT"
  },

  // --- Assignment - Week 12 (Data Analytics & Healthcare) ---
  {
    "id": "12.1",
    "question": "The two types of data analysis are",
    "options": ["Qualitative and Quantitative", "Repetitive and Quantitative", "Repetitive and Qualitative", "All of these"],
    "correctAnswer": "Qualitative and Quantitative",
    "topic": "Data Analytics & Healthcare"
  },
  {
    "id": "12.2",
    "question": "To perform an ANOVA, we must have a _______ response variable and at least one _______ factor.",
    "options": ["Discrete, categorical", "Continuous, quantitative", "Discrete, quantitative", "Continuous, categorical"],
    "correctAnswer": "Continuous, categorical",
    "topic": "Data Analytics & Healthcare"
  },
  {
    "id": "12.3",
    "question": "Select the statement(s) that denote the type of ANOVA. Statement I: One way analysis. Statement II: Two way analysis. Statement III: K-way analysis",
    "options": ["Statement I", "Statement II", "Statements I, II, and III", "None of these"],
    "correctAnswer": "Statements I, II, and III",
    "topic": "Data Analytics & Healthcare"
  },
  {
    "id": "12.4",
    "question": "What is the type of the data dispersion?",
    "options": ["Range", "Average absolute deviation", "Variance", "All of these"],
    "correctAnswer": "All of these",
    "topic": "Data Analytics & Healthcare"
  },
  {
    "id": "12.5",
    "question": "The two most relevant sensors directly used in agricultures are",
    "options": ["Soil moisture and proximity sensor", "Soil moisture and water level sensor", "ECG sensor and water level sensor", "All of these"],
    "correctAnswer": "Soil moisture and water level sensor",
    "topic": "Data Analytics & Healthcare"
  },
  {
    "id": "12.6",
    "question": "The mathematical equation that is formulated in the form of relationships between variables is known as",
    "options": ["Logical model", "Relational model", "Data dispersion", "Statistical model"],
    "correctAnswer": "Statistical model",
    "topic": "Data Analytics & Healthcare"
  },
  {
    "id": "12.7",
    "question": "What are the two types of statistical models?",
    "options": ["Qualitative and quantitative", "Complete and incomplete", "Regression and dispersion", "None of these"],
    "correctAnswer": "Complete and incomplete",
    "topic": "Data Analytics & Healthcare"
  },
  {
    "id": "12.8",
    "question": "Select the correct order of the component layers present in the lot healthcare.",
    "options": ["Sensing layer, cloud platform layer, aggregated layer, processing layer", "Sensing layer, aggregated layer, processing layer, cloud platform layer", "Aggregated layer, sensing layer, processing layer, cloud platform layer", "Sensing layer, processing layer, aggregated layer, cloud platform layer"],
    "correctAnswer": "Sensing layer, aggregated layer, processing layer, cloud platform layer",
    "topic": "Data Analytics & Healthcare"
  },
  {
    "id": "12.9",
    "question": "Wireless IoT driven solutions for remote healthcare facility provisioning brings healthcare to patients than bringing patients to healthcare.",
    "options": ["True", "False"],
    "correctAnswer": "True",
    "topic": "Data Analytics & Healthcare"
  },
  {
    "id": "12.10",
    "question": "Which of the following handheld devices are used for activity monitoring?",
    "options": ["EEG and GPS", "Accelerometer and EEG", "Accelerometer and GPS", "All of these"],
    "correctAnswer": "Accelerometer and GPS",
    "topic": "Data Analytics & Healthcare"
  },
  {
    "id": "12.11",
    "question": "Which of the following are components of loT?",
    "options": ["Sensing layer", "Aggregated layer", "Processing layer", "All of these"],
    "correctAnswer": "All of these",
    "topic": "Data Analytics & Healthcare"
  },
  {
    "id": "12.12",
    "question": "By performing continuous monitoring of a person's activity, it is not possible to observe his/her behavior or to identify any repetitive pattern in his/her day-to-day activity.",
    "options": ["True", "False"],
    "correctAnswer": "False",
    "topic": "Data Analytics & Healthcare"
  },
  {
    "id": "12.13",
    "question": "Deep learning based data analysis cannot be performed on videos",
    "options": ["True", "False"],
    "correctAnswer": "False",
    "topic": "Data Analytics & Healthcare"
  },
  {
    "id": "12.14",
    "question": "Which of the following are the inbuilt sensors that are present in high end smartphones?",
    "options": ["ECG and EEG", "Accelerometer, proximity sensor, and EEG", "Accelerometer, Compass, and Gyroscope", "Pressure sensor and NPK sensor"],
    "correctAnswer": "Accelerometer, Compass, and Gyroscope",
    "topic": "Data Analytics & Healthcare"
  },
  {
    "id": "12.15",
    "question": "Fill in the blank. Processing the handheld activity device data with artificial intelligence can be used for _______",
    "options": ["Fall detection", "Heart rate detection", "Vehicle detection", "All of these"],
    "correctAnswer": "Fall detection",
    "topic": "Data Analytics & Healthcare"
  }
];

// Wrap everything in DOMContentLoaded to ensure DOM elements are available
document.addEventListener('DOMContentLoaded', () => {
  // New approach: render all weeks, each week in its own box with the week's questions
  const weeksContainer = document.getElementById('weeks-container');
  const userAnswers = {}; // { '1.1': 'choice', ... }

  // Group questions by week (prefix before the dot in id)
  const weeks = quizData.reduce((acc, q) => {
    const weekKey = q.id.split('.')[0];
    if (!acc[weekKey]) acc[weekKey] = [];
    acc[weekKey].push(q);
    return acc;
  }, {});

  // (No selector controls — weeks are chosen by clicking a card)

  // After selector is populated, we'll create a card for each week in the hero area
  const cardsGrid = document.getElementById('week-cards');
  const cardsByWeek = {};
  
  // update progress indicator for a week card
  function updateCardProgress(weekKey) {
    const entry = cardsByWeek[weekKey];
    if (!entry) return;
    const questions = weeks[weekKey] || [];
    const total = questions.length;
    let answered = 0;
    questions.forEach(q => { if (userAnswers[q.id]) answered++; });
    const pct = total === 0 ? 0 : Math.round((answered / total) * 100);
    // progress UI removed; keep function tolerant in case of future UI
    if (entry.progressBar && entry.progressBar.style) {
      entry.progressBar.style.width = pct + '%';
    }
    if (entry.cardMeta) {
      entry.cardMeta.textContent = `${answered}/${total} answered`;
    }
  }

  // helper to open a week (hide cover, show weeks, reveal only selected week)
  function openWeek(weekKey) {
    const cover = document.getElementById('cover');
    if (cover) cover.style.display = 'none';
    // hide the main page heading when inside a week
    const mainHeading = document.querySelector('.quiz-container h1');
    if (mainHeading) mainHeading.style.display = 'none';
    weeksContainer.style.display = '';
    const boxes = weeksContainer.querySelectorAll('.week-box');
    boxes.forEach(b => b.style.display = b.dataset.week === weekKey ? '' : 'none');
    const target = weeksContainer.querySelector(`.week-box[data-week="${weekKey}"]`);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
      const firstInput = target.querySelector('input.option-input');
      if (firstInput) firstInput.focus();
    }
  }
  Object.keys(weeks).sort((a,b)=> Number(a)-Number(b)).forEach(weekKey => {
    const questions = weeks[weekKey];
    const card = document.createElement('div');
    card.className = 'card';
    const cardTitle = document.createElement('h4');
    cardTitle.textContent = `Week ${weekKey}`;
    const cardDesc = document.createElement('p');
    cardDesc.textContent = `${questions.length} questions · ${questions[0] && questions[0].topic ? questions[0].topic : ''}`;
    // make the whole card behave like a button (clickable and keyboard accessible)
    card.tabIndex = 0;
    card.setAttribute('role', 'button');
    card.addEventListener('click', () => openWeek(weekKey));
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openWeek(weekKey);
      }
    });
    card.appendChild(cardTitle);
    card.appendChild(cardDesc);
  card.appendChild(cardTitle);
  card.appendChild(cardDesc);
    cardsGrid.appendChild(card);
  cardsByWeek[weekKey] = { card };
  });

  // Render each week
  Object.keys(weeks).sort((a,b)=> Number(a)-Number(b)).forEach(weekKey => {
    const questions = weeks[weekKey];

    const weekBox = document.createElement('div');
    weekBox.className = 'week-box';
  // tag with week key for filtering
  weekBox.dataset.week = weekKey;

    const header = document.createElement('div');
    header.className = 'week-header';
    const title = document.createElement('h3');
    // Use topic from first question if available
    const topic = questions[0] && questions[0].topic ? questions[0].topic : `Week ${weekKey}`;
    title.textContent = `Week ${weekKey} — ${topic}`;
    header.appendChild(title);

    weekBox.appendChild(header);

    const questionsList = document.createElement('div');
    questionsList.className = 'questions-list';

    questions.forEach((q, qIndex) => {
      const qDiv = document.createElement('div');
      qDiv.className = 'question-block';
      qDiv.style.marginBottom = '14px';
      // tag the DOM node with the question id for later lookup
      qDiv.dataset.qid = q.id;

      const qText = document.createElement('div');
      qText.className = 'question-text';
      qText.textContent = `Q${qIndex + 1}. ${q.question}`;
      qDiv.appendChild(qText);

      const optsContainer = document.createElement('div');
      optsContainer.className = 'options-container';

      q.options.forEach((opt, optIndex) => {
        const optionId = `${q.id}-o${optIndex}`;
        const input = document.createElement('input');
        input.type = 'radio';
        // name should be unique per question so radios are grouped
        input.name = `q-${q.id}`;
        input.id = optionId;
        input.value = opt;
        input.className = 'option-input';

        // restore previous selection if any
        if (userAnswers[q.id] === opt) input.checked = true;

        input.addEventListener('change', () => {
          userAnswers[q.id] = input.value;
          // update progress for this week
          updateCardProgress(weekKey);
        });

        const label = document.createElement('label');
        label.htmlFor = optionId;
        label.textContent = opt;
        label.className = 'option-label';

        // append input then label so CSS selector input:checked + .option-label works
        optsContainer.appendChild(input);
        optsContainer.appendChild(label);
      });

      qDiv.appendChild(optsContainer);
      questionsList.appendChild(qDiv);
    });

    weekBox.appendChild(questionsList);

    // Controls for the week: submit and restart
    const controls = document.createElement('div');
    controls.className = 'week-controls';

    const submitBtn = document.createElement('button');
    submitBtn.textContent = 'Submit Week ' + weekKey;
    submitBtn.className = 'submit-week-btn';

  controls.appendChild(submitBtn);
    weekBox.appendChild(controls);

  // Summary area shown at the bottom of the week (score/unanswered)
  const summary = document.createElement('div');
  summary.className = 'week-summary';
  summary.style.marginTop = '12px';
  weekBox.appendChild(summary);

    // Back to Home button (shows cover/cards again)
    const backHomeBtn = document.createElement('button');
    backHomeBtn.textContent = 'Back to Home';
    backHomeBtn.className = 'back-home-btn';
    // place it after the summary
    weekBox.appendChild(backHomeBtn);

    backHomeBtn.addEventListener('click', () => {
      const cover = document.getElementById('cover');
      if (cover) cover.style.display = '';
      // hide all week boxes and the weeks container
      const boxes = weeksContainer.querySelectorAll('.week-box');
      boxes.forEach(b => b.style.display = 'none');
      weeksContainer.style.display = 'none';
      // show the main page heading when returning home
      const mainHeading = document.querySelector('.quiz-container h1');
      if (mainHeading) mainHeading.style.display = '';
      // focus the first card so keyboard users can continue
      const firstCard = document.querySelector('#week-cards .card');
      if (firstCard) firstCard.focus();
      // scroll to top where cover is
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // Submit handler: mark each question inline and disable options
    submitBtn.addEventListener('click', () => {
      questions.forEach((q) => {
        const qDiv = weekBox.querySelector(`[data-qid="${q.id}"]`);
        if (!qDiv) return;
        const selectedInput = qDiv.querySelector('input[type="radio"]:checked');
        const selectedValue = selectedInput ? selectedInput.value : null;

        // mark labels: correct vs incorrect
        const labels = qDiv.querySelectorAll('.option-label');
        labels.forEach(label => {
          // remove any previous state
          label.classList.remove('correct', 'incorrect', 'unanswered');
          // the associated input is the previous sibling (inputs and labels are appended input then label)
          const input = label.previousElementSibling;
          const labelText = label.textContent;
          if (labelText === q.correctAnswer) {
            label.classList.add('correct');
          } else if (input && input.checked && labelText !== q.correctAnswer) {
            // user selected this but it's wrong
            label.classList.add('incorrect');
          } else if (!selectedValue) {
            // question left unanswered — de-emphasize non-correct options
            label.classList.add('unanswered');
          }
        });

        // add inline badges to labels instead of a feedback line
        // remove any existing inline badges
        labels.forEach(label => {
          const old = label.querySelector('.inline-badge');
          if (old) old.remove();
        });

        labels.forEach(label => {
          const input = label.previousElementSibling;
          const labelText = label.textContent;
          // For the correct option, always show the correct marker; if the question was unanswered, show "Not answered" instead of "Correct"
          if (labelText === q.correctAnswer) {
            label.classList.add('correct');
            const span = document.createElement('span');
            if (!selectedValue) {
              span.className = 'inline-badge unanswered-badge';
              span.textContent = 'Not answered';
            } else {
              span.className = 'inline-badge correct-badge';
              span.textContent = 'Correct';
            }
            label.appendChild(span);
          } else if (input && input.checked && labelText !== q.correctAnswer) {
            // user's wrong selection
            label.classList.add('incorrect');
            const span = document.createElement('span');
            span.className = 'inline-badge incorrect-badge';
            span.textContent = 'Incorrect';
            label.appendChild(span);
          } else if (!selectedValue) {
            // unanswered case: de-emphasize non-correct options
            label.classList.add('unanswered');
          }
        });

        // disable all inputs for this question so answers cannot be changed
        const inputs = qDiv.querySelectorAll('input.option-input');
        inputs.forEach(i => i.disabled = true);
      });

      // compute score and unanswered list and show at bottom
      const total = questions.length;
      let score = 0;
      const unanswered = [];
      questions.forEach((q, idx) => {
        const ans = userAnswers[q.id];
        if (ans && ans === q.correctAnswer) score++;
        if (!ans) unanswered.push(idx + 1);
      });

  summary.innerHTML = `<strong>Score:</strong> ${score} / ${total}`;

      // update progress on the card
      updateCardProgress(weekKey);
      // scroll to top of the week so user sees first items
      weekBox.scrollIntoView({ behavior: 'smooth' });
    });

    // Restart option removed (answers persist until the user navigates back or reloads)

    weeksContainer.appendChild(weekBox);
    // initialize progress for the card corresponding to this week
    updateCardProgress(weekKey);
  });

  // By default keep the weeks hidden so the front page is only the cover (week selector/cards)
  weeksContainer.style.display = 'none';

  // No 'Show all weeks' control — weeks are opened only by clicking a card

  // No filtering handlers here — weeks are opened by clicking cards on the cover
});