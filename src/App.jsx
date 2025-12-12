import IntroProfile from "./profiles/IntroProfile";

import InfoProvider from "./providers/InfoProvider";
import InfoProfile from "./profiles/InfoProfile";

import CounterProvider from "./providers/CounterProvider";
import SiblingProfile from "./profiles/SiblingProfile";
import DefaultValueProfile from "./profiles/DefaultValueProfile";
import CounterProfile from "./profiles/CounterProfile";

import UserProvider from "./providers/UserProvider";
import MultiContextProfile from "./profiles/MultiContextProfile";
import ConditionalProfile from "./profiles/ConditionalProfile";

import ThemeProvider from "./providers/ThemeProvider";
import ThemeProfile from "./profiles/ThemeProfile";

import ApiUserProvider from "./providers/ApiUserProvider";
import ApiUserProfile from "./profiles/ApiUserProfile";

const App = () => {
  return (
    <div className="app-root">
      <h1>Context API Tasks Demo</h1>

      {/* 1. Intro */}
      <IntroProfile />

      {/* 2,3,4: simple context, provider, useContext */}
      <InfoProvider>
        <InfoProfile />
      </InfoProvider>

      {/* 5,6,7,8,9: counter + siblings + nested + update */}
      <DefaultValueProfile />
      <CounterProvider>
        <SiblingProfile />
        <CounterProfile />
      </CounterProvider>

      {/* 10,11: multiple contexts + conditional */}
      <UserProvider>
        <MultiContextProfile />
        <ConditionalProfile />
      </UserProvider>

      {/* 12: theme toggle */}
      <ThemeProvider>
        <ThemeProfile />
      </ThemeProvider>

      {/* 13: API data */}
      <ApiUserProvider>
        <ApiUserProfile />
      </ApiUserProvider>
    </div>
  );
};

export default App;
