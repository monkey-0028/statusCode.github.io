# SRS
## Define system

## System workflow

## Function requirements
### Login system - functional requirements
* **FR_01** : Saves and Loads the *Timer CONFIGURATION*
* **FR_02** : For *version 1.0*, two login options must be implemented
    * Google Login
    * Manual registration login
        * Form will be given -
            * Fill : userName, Email, Password
            * Verify Email using OTP
        * Login can be made through two ways
            * Using userName/email + Password
            * E-mail + OTP

* **FR_03** : Also save the following
    * Profile name
    * Profile picture / avatar(defaults)

### System - functional requirements
* **FR_04** : System will contain Profiles (created by user)
    * Each profile will contain set of *Configurable Timers*
* **FR_05** : When no profile, show a plus sign that says "Add profile" button only
* **FR_06** : Profile Configuration - Cliking "Add profile" button will trigger a form
    * Form will contain the following
        * Title of Profile
        * Optional Text *(Supports basic MarkDown - wordlimit 100)*
        * SVG logo (option will be provided by application)
        * rest between timer
        * startTimer duration
        * endTimer duration
    * "Create" button will create the Profile.
    * Profile will show in homepage in rectangular Card format
    * It will show the following informations (on card)
        * Title
        * Optinal Text
        * SVG logo
        * Total timer it includes
        * net time to complete that profile (all sets of timers)
* **FR_07** : Feature to group Profile in one folder. 
    * The Forms and the groups will be placed at one place
    * the groups will have folder like icon
    * clicking the group, expands the contained profiles
* **FR_08** : On clicking the Profile, the Timer interface will open
    * If no timer availble, then It will show "Add timer" Message. 
    * on the top, there will be + sign button, which can add multiple timers
    * the flow will be :- 
        * startTimer ->  timer 1 -> timer 2 -> timer 3 -> endTimer
    * On clking +, a default timer will be created and added to the profile.
* **FR_09** : There will be a "save" button on top for profile, which will permanently save the Profile after configuring. (adding timer or editing the configuration of profile)
* **FR_10** : There will be a "edit" button hidden in three dot of the profile. it Gives option to edit the following profile configurations :-
    * Title of Profile
    * Optinal text
    * SVG logo
    * rest between timer
    * warning of rest between timer
    * startTimer duration
    * warning of startTimer duration
    * endTimer duration
    * warning of endTimer duration
* **FR_11** : Each timer card, is editable. top right corner, "edit" button will be available. which can add the following configuation to the timer :-
    * Title
    * Optinal Text *(support limited MarkDown) - word limit 100*
    * Number of Rounds
    * Time of each round
    * Rest time between the Rounds
    * Warning of Round time over
    * Warningn of Rest time over
* **FR_12** : A "save" button will be there to save the timer settings
* **FR_13** : The timer card will show the following information before timer starts:-
    * Title
    * Optional text
    * Number of rounds
* **FR_14** : The Profile will have a "start" button which will start the timer to execute one by one.
* **FR_15** : The timer card will show the following info after timer starts :-
    * Title
    * Current round / Number of rounds
    * Count down timer
    * Left-Right arrow button : to skip the rounds
* **FR_16** : START TIMER- will show text, work starting in...{countDown time}
* **FR_17** : END TIMER- will show text, work ending in...{countDown time}
* **FR_18** : REST-BW-TIMER- will show text, next work in...{countDown time}
* **FR_19** : REST-BW-ROUND- will show text, rest...{countDown time}
* **FR_20** : Each event will have different sound :-
    * startTimer countDown
    * RoundTimer starts
    * Warning of round time over
    * RestTimer starts
    * Warning of rest time over
    * endTimer counDown
    * restBWround timer countDown

***NOTE: version 1.0 : no option to add custom sound***


