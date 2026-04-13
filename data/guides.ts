export interface Step {
  title: string;
  description: string;
}

export interface CrossLink {
  text: string;   // the anchor text that will be a link
  href: string;   // the URL to link to
  context: string; // the full sentence containing the link
}

export interface Guide {
  slug: string;
  title: string;
  metaDescription: string;
  intro: string;
  steps: Step[];
  tips?: string[];
  tools?: string[];
  supply?: string[];
  // Natural prose paragraphs shown BEFORE the steps that link to related guides
  beforeStart?: { prose: string; links: { anchor: string; href: string }[] }[];
  // Natural prose paragraphs shown AFTER the steps / tips that link to next actions
  afterComplete?: { prose: string; links: { anchor: string; href: string }[] }[];
}

export const GUIDES: Guide[] = [
  {
    slug: "download-install",
    title: "How to Download and Install Royal X Casino APK",
    metaDescription: "Step-by-step guide to download and install Royal X Casino APK on Android. Get the latest version V2.54.1 safely from the official website.",
    intro: "Royal X Casino APK is not at Google Play Store, and you need to get the app from any safe site. But getting the app from its own website will help you to have the genuine APK file and latest version. This means you must allow the unknown sources by navigating to your device security & privacy section. There allowing it will now make your device accept all the files from any other sources.",
    tools: ["Android Smartphone (Android 4.0+)", "Stable Internet Connection", "File Manager App"],
    supply: ["Royal X Casino APK File (9MB)", "Free Storage Space"],
    steps: [
      {
        title: "Go to Official Website",
        description: "Open the Royal X Casino official website where you will land on the homepage. As it's important to have this app from here so that you can get its latest version and genuine file setup.",
      },
      {
        title: "Click on the Button",
        description: "There you will find a button or link titled as Download. So click on it and then the procedure will start soon.",
      },
      {
        title: "Wait for the Procedure",
        description: "You must patiently wait for the completion of this app's download and now here you are done with this first setup-process.",
      },
      {
        title: "Get into your File Manager",
        description: "Go and find this new APK file there in your Downloads Folder inside the File Manager.",
      },
      {
        title: "Initiate the Installation",
        description: "Now click on the file and then you can see the Installation take place within seconds.",
      },
      {
        title: "Create a Shortcut",
        description: "Once the installation is completed you can see the complete file setup there. So better to create a shortcut to this app on your device home screen.",
      },
    ],
    afterComplete: [
      {
        prose: "Now that the app is installed, your next step is to create a free account. Follow our __sign-up guide__ which walks you through the full registration process step by step.",
        links: [{ anchor: "sign-up guide", href: "/how-to/sign-up" }],
      },
      {
        prose: "Once your account is ready, you will need to add credits to your wallet. Read our __deposit guide__ to learn how to fund your account using Easypaisa or JazzCash.",
        links: [{ anchor: "deposit guide", href: "/how-to/deposit" }],
      },
    ],
  },
  {
    slug: "sign-up",
    title: "How to Sign-Up and Log-In at Royal X Casino",
    metaDescription: "Learn how to register and create a free account at Royal X Casino. Step-by-step sign up guide for new players in Pakistan.",
    intro: "Royal X Casino allows all its users to make an account for free by using their basic information. So here we are going to know how to sign-up at this platform.",
    tools: ["Royal X Casino App (installed on Android)", "Active Mobile Number or Email"],
    beforeStart: [
      {
        prose: "Before you sign up, make sure you have already __downloaded and installed__ the Royal X Casino APK on your Android device. If you haven't done that yet, follow our installation guide first.",
        links: [{ anchor: "downloaded and installed", href: "/how-to/download-install" }],
      },
    ],
    steps: [
      { title: "Open the App", description: "Open the Royal X Casino App on your Android devices." },
      { title: "Tap Sign-Up or Register", description: "Then there you will see a button tagged as Sign-Up/Register, so go and choose any of them." },
      { title: "Enter Your Details", description: "Now enter your Name, Email and Mobile Number which must be active." },
      { title: "Verify with OTP", description: "Then you will get an OTP which is needed so that you can complete your Account Verification procedure." },
      { title: "Choose a Username", description: "Now its time to think of any good username must be unique and not already taken." },
      { title: "Create a Password", description: "Then a password with some good characters and digits in it." },
      { title: "Review and Submit", description: "Lastly you need to re-check all this data carefully so that there should not be any mistake. Click on the Submit button and wait." },
      { title: "Re-open and Log In", description: "Then go close this app and re-open it again. Now enter your new credentials and log into the app to kickstart your game journey at this app." },
    ],
    afterComplete: [
      {
        prose: "After signing up, it is a good idea to immediately __bind your email__ to your account. This protects your account and makes password recovery easy if you ever forget your login details.",
        links: [{ anchor: "bind your email", href: "/how-to/bind-email" }],
      },
      {
        prose: "Once you are logged in, you are ready to add credits. Read our __step-by-step deposit guide__ to fund your wallet using Easypaisa, JazzCash, or your bank account.",
        links: [{ anchor: "step-by-step deposit guide", href: "/how-to/deposit" }],
      },
    ],
  },
  {
    slug: "deposit",
    title: "How to Deposit Money at Royal X Casino",
    metaDescription: "Complete guide to depositing money in Royal X Casino using Easypaisa, JazzCash, or bank transfer. Fast and secure deposits in Pakistan.",
    intro: "Royal X Casino supports the most popular Pakistani payment methods including Easypaisa, JazzCash, and local bank transfers. Here is the full deposit process.",
    tools: ["Royal X Casino App", "Easypaisa / JazzCash Account or Bank Account"],
    beforeStart: [
      {
        prose: "To deposit, you first need a registered account. If you haven't created one yet, read our __sign-up guide__ first.",
        links: [{ anchor: "sign-up guide", href: "/how-to/sign-up" }],
      },
      {
        prose: "If the app is not yet on your phone, start with our __download and installation guide__ to get the app set up in under 2 minutes.",
        links: [{ anchor: "download and installation guide", href: "/how-to/download-install" }],
      },
    ],
    steps: [
      { title: "Launch the App and Go to Wallet", description: "Launch the Royal X Casino App on your devices and then go to its Wallet section." },
      { title: "Select Deposit", description: "There you will see a dropdown from where you must go with the first one which will be Deposit." },
      { title: "Enter Payment Source", description: "Then enter the Payment Source which are supported by this app, as here you can use the Easypaisa, JazzCash and local bank accounts." },
      { title: "Enter Amount and Details", description: "Next you must enter the Amount and other details which will be asked here." },
      { title: "Read Terms and Pay", description: "Read all the Terms and Conditions, then hit there on the Pay button to continue." },
      { title: "Wait for Credits", description: "This is going to take few minutes and then you can have the credits which you are going to use in your games later." },
    ],
    afterComplete: [
      {
        prose: "With credits in your wallet, head to the __games section__ to choose from over 30 casino and card games including Teen Patti, Dragon Tiger, Mines, Crash and more.",
        links: [{ anchor: "games section", href: "/games" }],
      },
      {
        prose: "Don't forget to check the __bonuses page__ before you start playing — you may have a welcome bonus or recharge rebate waiting that gives you extra free credits.",
        links: [{ anchor: "bonuses page", href: "/bonuses" }],
      },
      {
        prose: "When you are ready to cash out your winnings, follow our __withdrawal guide__ for the exact steps.",
        links: [{ anchor: "withdrawal guide", href: "/how-to/withdraw" }],
      },
    ],
  },
  {
    slug: "withdraw",
    title: "How to Withdraw Money from Royal X Casino",
    metaDescription: "Step-by-step guide to withdrawing your winnings from Royal X Casino to Easypaisa, JazzCash or bank account in Pakistan.",
    intro: "Withdrawing your winnings from Royal X Casino is straightforward. The platform supports withdrawals to Easypaisa, JazzCash, and local bank accounts. Here is the full withdrawal process.",
    tools: ["Royal X Casino App", "Easypaisa / JazzCash Account or Bank Account"],
    beforeStart: [
      {
        prose: "To withdraw, you need winnings in your wallet. If you haven't deposited yet, read our __deposit guide__ first to learn how to fund your account.",
        links: [{ anchor: "deposit guide", href: "/how-to/deposit" }],
      },
      {
        prose: "Want to make the most of your balance before withdrawing? Check our __winning tips__ for strategies that help you earn more before you cash out.",
        links: [{ anchor: "winning tips", href: "/winning-tips" }],
      },
    ],
    steps: [
      { title: "Open Royal X Casino and Go to Wallet", description: "Open the Royal X Casino and then you must navigate to its Wallet section." },
      { title: "Choose Withdrawal and Payment Method", description: "Now here choose the Withdrawal and a Payment Method." },
      { title: "Enter Amount and Account Details", description: "Then Amount along with some account details so be careful while entering that." },
      { title: "Read the Guidelines", description: "Then read the Guidelines and know the details very well." },
      { title: "Tap Pay to Confirm", description: "Just go and click on the Pay button so the process will carry on." },
      { title: "Wait for Transfer", description: "Now few hours it's going to take and then you can get the money from any given source." },
    ],
    afterComplete: [
      {
        prose: "Received your money? Great! If you want to keep playing, read our __deposit guide__ to top up your wallet again with a recharge rebate bonus.",
        links: [{ anchor: "deposit guide", href: "/how-to/deposit" }],
      },
      {
        prose: "For more ways to earn without depositing, explore all the __bonuses and rewards__ available — including the referral reward and seasonal promotions.",
        links: [{ anchor: "bonuses and rewards", href: "/bonuses" }],
      },
    ],
  },
  {
    slug: "recover-password",
    title: "How to Recover any Forgotten Password at Royal X Casino",
    metaDescription: "Lost your Royal X Casino password? Follow this simple guide to recover and reset your password in minutes.",
    intro: "In case you are unable to remember your password at Royal X Casino you can just follow the steps below to fix this issue.",
    tools: ["Royal X Casino App", "Registered Mobile Number or Email"],
    beforeStart: [
      {
        prose: "If you haven't linked an email to your account yet, recovering your password will require your registered mobile number. We strongly recommend __binding your email__ to your account right after reading this guide — it makes future recovery much easier.",
        links: [{ anchor: "binding your email", href: "/how-to/bind-email" }],
      },
    ],
    steps: [
      { title: "Open the Royal X Casino App", description: "First go and open the Royal X Casino App." },
      { title: "Tap Forgot Password", description: "Then there you will see options like Forgot Password/Recover Password, just choose any of them." },
      { title: "Set a New Password", description: "Think of a New Password and then click on the Update button." },
      { title: "Re-login", description: "You will see that the app will ask you to re-login again. So go and open the app, then using the new credentials just sign in and start enjoying your gameplay time." },
    ],
    tips: [
      "Try not to share your password with anyone even with your close ones are not trusted when it comes to your credentials.",
      "Change your password every time you log out.",
      "Use unique and some difficult characters in it to make it highly un guessable for others.",
      "Enable the two-step authentication.",
    ],
    afterComplete: [
      {
        prose: "To prevent losing access again, follow our guide to __bind your email__ to your Royal X Casino account. This gives you an additional recovery option.",
        links: [{ anchor: "bind your email", href: "/how-to/bind-email" }],
      },
      {
        prose: "If you need to create a completely new account, read our __sign-up guide__ to register in just a few minutes.",
        links: [{ anchor: "sign-up guide", href: "/how-to/sign-up" }],
      },
    ],
  },
  {
    slug: "redeem-code",
    title: "How to Use Royal X Casino Redeem Code",
    metaDescription: "Step-by-step guide to redeeming codes in Royal X Casino. Learn where to enter your redeem code and get free bonus credits in Pakistan.",
    intro: "Royal X Casino offers redeem codes that you can use to get free bonus credits, chips, and rewards without making a deposit. Here is exactly how to find and use a Royal X Casino redeem code.",
    tools: ["Royal X Casino App (installed on Android)", "Active Royal X Casino Account", "Valid Redeem Code"],
    beforeStart: [
      {
        prose: "To use a redeem code you must first have a registered Royal X Casino account. If you haven't created one yet, follow our __sign-up guide__ to register in a few minutes.",
        links: [{ anchor: "sign-up guide", href: "/how-to/sign-up" }],
      },
      {
        prose: "Make sure you have the __latest version__ of the Royal X Casino APK installed. Older versions may not support the redeem code feature.",
        links: [{ anchor: "latest version", href: "/download" }],
      },
    ],
    steps: [
      {
        title: "Open the Royal X Casino App",
        description: "Launch the Royal X Casino app on your Android device and log in to your account using your registered credentials.",
      },
      {
        title: "Go to Your Profile or Wallet",
        description: "Tap on your profile icon or navigate to the Wallet section from the main menu. The redeem code option is usually located inside the profile settings or promotions section.",
      },
      {
        title: "Find the Redeem Code Option",
        description: "Look for an option labelled 'Redeem Code', 'Gift Code', or 'Promo Code'. Tap on it to open the redeem code entry screen.",
      },
      {
        title: "Enter Your Code",
        description: "Type or paste your Royal X Casino redeem code carefully into the input field. Make sure there are no extra spaces and that the code is entered exactly as provided — codes are usually case-sensitive.",
      },
      {
        title: "Tap Confirm or Redeem",
        description: "Once the code is entered, tap the Confirm or Redeem button. If the code is valid and not yet expired, you will see a success message and the bonus will be instantly credited to your account.",
      },
      {
        title: "Check Your Wallet",
        description: "Go to your Wallet to confirm the bonus credits have been added. You can now use these credits to play any games in the Royal X Casino game gallery.",
      },
    ],
    tips: [
      "Redeem codes are usually time-limited — use them as soon as you get them before they expire.",
      "Follow Royal X Casino's official social media pages and Telegram channel to get the latest redeem codes.",
      "Each code can typically only be used once per account.",
      "If a code shows as invalid, double-check that you are entering it correctly, including uppercase and lowercase letters.",
      "Combine your redeem code bonus with the daily login bonus and deposit rebate for maximum credits.",
    ],
    afterComplete: [
      {
        prose: "Now that you have free credits in your wallet, head to the __games section__ and choose from cards, mines, slots, crash, and many more games to start winning.",
        links: [{ anchor: "games section", href: "/games" }],
      },
      {
        prose: "Don't miss out on other free bonuses — check the __bonuses page__ for the full list of daily rewards, referral bonuses, and seasonal promotions available.",
        links: [{ anchor: "bonuses page", href: "/bonuses" }],
      },
    ],
  },
  {
    slug: "bind-email",
    title: "How to Bind an Email at Royal X Casino",
    metaDescription: "Learn how to link your email address to your Royal X Casino account for better security and easy account recovery.",
    intro: "To bind your email at Royal X Casino, you must follow the steps below.",
    tools: ["Royal X Casino App", "Active Email Address or Mobile Number"],
    beforeStart: [
      {
        prose: "Before binding your email, you need an existing Royal X Casino account. If you are new, start with our __sign-up guide__ to create your account first.",
        links: [{ anchor: "sign-up guide", href: "/how-to/sign-up" }],
      },
    ],
    steps: [
      { title: "Launch the Royal X Casino App", description: "First go and launch the Royal X Casino App." },
      { title: "Go to Account Settings", description: "Then go to its Account Setting in the guest mode." },
      { title: "Select Bind Email", description: "Then you will get to see the Bind Email/Register Email options, so go with any of it." },
      { title: "Enter Your Number or Email", description: "You must enter your Number or Email which should be active." },
      { title: "Enter the Verification Code", description: "You are going to receive a Code so by entering that you can complete the verification process here." },
      { title: "Confirmation", description: "That means your email/number are now linked to this app. This is done as it is going to help you to recover your account in future in case if you do not remember them." },
    ],
    afterComplete: [
      {
        prose: "With your email bound, your account is now secure. If you ever forget your password in the future, follow our __password recovery guide__ to regain access instantly.",
        links: [{ anchor: "password recovery guide", href: "/how-to/recover-password" }],
      },
      {
        prose: "Now that your account is secured, it's a great time to make your first deposit. Follow our __deposit guide__ to add credits using Easypaisa or JazzCash.",
        links: [{ anchor: "deposit guide", href: "/how-to/deposit" }],
      },
    ],
  },
];
