<!--
  Copyright (C) 2023 Nethesis S.r.l.
  SPDX-License-Identifier: GPL-3.0-or-later
-->
<template>
  <cv-grid fullWidth>
    <cv-row>
      <cv-column class="page-title">
        <h2>{{ $t("settings.title") }}</h2>
      </cv-column>
    </cv-row>
    <cv-row v-if="error.getConfiguration">
      <cv-column>
        <NsInlineNotification
          kind="error"
          :title="$t('action.get-configuration')"
          :description="error.getConfiguration"
          :showCloseButton="false"
        />
      </cv-column>
    </cv-row>
    <cv-row>
      <cv-column>
        <cv-tile light>
          <cv-form @submit.prevent="configureModule">
            <cv-text-input
              :label="$t('settings.host')"
              v-model="host"
              placeholder="studio.example.org"
              :disabled="loading.getConfiguration || loading.configureModule"
              :invalid-message="error.host"
              ref="host"
            ></cv-text-input>
            <cv-toggle
              value="lets_encrypt"
              :label="$t('settings.lets_encrypt')"
              v-model="letsEncrypt"
              :disabled="loading.getConfiguration || loading.configureModule"
            >
              <template slot="text-left">{{ $t("settings.disabled") }}</template>
              <template slot="text-right">{{ $t("settings.enabled") }}</template>
            </cv-toggle>
            <cv-toggle
              value="allow_registration"
              :label="$t('settings.allow_registration')"
              v-model="allowRegistration"
              :disabled="loading.getConfiguration || loading.configureModule"
            >
              <template slot="text-left">{{ $t("settings.disabled") }}</template>
              <template slot="text-right">{{ $t("settings.enabled") }}</template>
            </cv-toggle>
            <cv-toggle
              value="turn_enabled"
              :label="$t('settings.turn_enabled')"
              v-model="turnEnabled"
              :disabled="loading.getConfiguration || loading.configureModule"
            >
              <template slot="text-left">{{ $t("settings.disabled") }}</template>
              <template slot="text-right">{{ $t("settings.enabled") }}</template>
            </cv-toggle>
            <cv-text-input
              :label="$t('settings.ice_servers')"
              v-model="iceServers"
              :helper-text="$t('settings.ice_servers_help')"
              :disabled="loading.getConfiguration || loading.configureModule"
              :invalid-message="error.ice_servers"
              ref="ice_servers"
            ></cv-text-input>
            <cv-toggle
              value="livekit_enabled"
              :label="$t('settings.livekit_enabled')"
              v-model="livekitEnabled"
              :disabled="loading.getConfiguration || loading.configureModule"
            >
              <template slot="text-left">{{ $t("settings.disabled") }}</template>
              <template slot="text-right">{{ $t("settings.enabled") }}</template>
            </cv-toggle>
            <cv-text-input
              :label="$t('settings.livekit_url')"
              v-model="livekitUrl"
              :helper-text="$t('settings.livekit_url_help')"
              placeholder="wss://your-project.livekit.cloud"
              :disabled="loading.getConfiguration || loading.configureModule"
              :invalid-message="error.livekit_url"
              ref="livekit_url"
            ></cv-text-input>
            <cv-text-input
              :label="$t('settings.livekit_api_key')"
              v-model="livekitApiKey"
              :disabled="loading.getConfiguration || loading.configureModule"
              :invalid-message="error.livekit_api_key"
              ref="livekit_api_key"
            ></cv-text-input>
            <cv-text-input
              type="password"
              :label="$t('settings.livekit_api_secret')"
              v-model="livekitApiSecret"
              :placeholder="livekitSecretSet ? $t('settings.livekit_secret_saved') : ''"
              :helper-text="$t('settings.livekit_api_secret_help')"
              :disabled="loading.getConfiguration || loading.configureModule"
              :invalid-message="error.livekit_api_secret"
              ref="livekit_api_secret"
            ></cv-text-input>
            <cv-text-input
              type="number"
              min="0"
              :label="$t('settings.storage_limit_gb')"
              v-model="storageLimitGb"
              :helper-text="$t('settings.storage_limit_gb_help')"
              :disabled="loading.getConfiguration || loading.configureModule"
              :invalid-message="error.storage_limit_gb"
              ref="storage_limit_gb"
            ></cv-text-input>
            <cv-row v-if="error.configureModule">
              <cv-column>
                <NsInlineNotification
                  kind="error"
                  :title="$t('action.configure-module')"
                  :description="error.configureModule"
                  :showCloseButton="false"
                />
              </cv-column>
            </cv-row>
            <NsButton
              kind="primary"
              :icon="Save20"
              :loading="loading.configureModule"
              :disabled="loading.getConfiguration || loading.configureModule"
              >{{ $t("settings.save") }}</NsButton
            >
          </cv-form>
        </cv-tile>
      </cv-column>
    </cv-row>
  </cv-grid>
</template>

<script>
import to from "await-to-js";
import { mapState } from "vuex";
import {
  QueryParamService,
  UtilService,
  TaskService,
  IconService,
  PageTitleService,
} from "@nethserver/ns8-ui-lib";

export default {
  name: "Settings",
  mixins: [
    TaskService,
    IconService,
    UtilService,
    QueryParamService,
    PageTitleService,
  ],
  pageTitle() {
    return this.$t("settings.title") + " - " + this.appName;
  },
  data() {
    return {
      q: {
        page: "settings",
      },
      urlCheckInterval: null,
      host: "",
      letsEncrypt: false,
      allowRegistration: false,
      turnEnabled: true,
      iceServers: "",
      livekitEnabled: true,
      storageLimitGb: "10",
      livekitUrl: "",
      livekitApiKey: "",
      livekitApiSecret: "",
      livekitSecretSet: false,
      loading: {
        getConfiguration: false,
        configureModule: false,
      },
      error: {
        getConfiguration: "",
        configureModule: "",
        host: "",
        lets_encrypt: "",
        allow_registration: "",
        ice_servers: "",
        storage_limit_gb: "",
        livekit_url: "",
        livekit_api_key: "",
        livekit_api_secret: "",
      },
    };
  },
  computed: {
    ...mapState(["instanceName", "core", "appName"]),
  },
  beforeRouteEnter(to, from, next) {
    next((vm) => {
      vm.watchQueryData(vm);
      vm.urlCheckInterval = vm.initUrlBindingForApp(vm, vm.q.page);
    });
  },
  beforeRouteLeave(to, from, next) {
    clearInterval(this.urlCheckInterval);
    next();
  },
  created() {
    this.getConfiguration();
  },
  methods: {
    async getConfiguration() {
      this.loading.getConfiguration = true;
      this.error.getConfiguration = "";
      const taskAction = "get-configuration";
      const eventId = this.getUuid();

      // register to task error
      this.core.$root.$once(
        `${taskAction}-aborted-${eventId}`,
        this.getConfigurationAborted
      );

      // register to task completion
      this.core.$root.$once(
        `${taskAction}-completed-${eventId}`,
        this.getConfigurationCompleted
      );

      const res = await to(
        this.createModuleTaskForApp(this.instanceName, {
          action: taskAction,
          extra: {
            title: this.$t("action." + taskAction),
            isNotificationHidden: true,
            eventId,
          },
        })
      );
      const err = res[0];

      if (err) {
        console.error(`error creating task ${taskAction}`, err);
        this.error.getConfiguration = this.getErrorMessage(err);
        this.loading.getConfiguration = false;
        return;
      }
    },
    getConfigurationAborted(taskResult, taskContext) {
      console.error(`${taskContext.action} aborted`, taskResult);
      this.error.getConfiguration = this.$t("error.generic_error");
      this.loading.getConfiguration = false;
    },
    getConfigurationCompleted(taskContext, taskResult) {
      this.loading.getConfiguration = false;
      const config = taskResult.output;

      this.host = config.host;
      this.letsEncrypt = config.lets_encrypt;
      this.allowRegistration = config.allow_registration;
      this.turnEnabled = config.turn_enabled;
      this.iceServers = config.ice_servers;
      this.livekitEnabled = config.livekit_enabled;
      this.storageLimitGb = String(config.storage_limit_gb);
      this.livekitUrl = config.livekit_url;
      this.livekitApiKey = config.livekit_api_key;
      this.livekitApiSecret = "";
      this.livekitSecretSet = config.livekit_secret_set;
      this.focusElement("host");
    },
    validateConfigureModule() {
      this.clearErrors(this);
      let isValidationOk = true;

      if (!this.host) {
        this.error.host = this.$t("common.required");
        this.focusElement("host");
        isValidationOk = false;
      }
      return isValidationOk;
    },
    configureModuleValidationFailed(validationErrors) {
      this.loading.configureModule = false;
      let focusAlreadySet = false;

      for (const validationError of validationErrors) {
        const field = validationError.field;

        if (field !== "(root)") {
          // set i18n error message
          this.error[field] = this.$t("settings." + validationError.error);

          if (!focusAlreadySet) {
            this.focusElement(field);
            focusAlreadySet = true;
          }
        }
      }
    },
    async configureModule() {
      const isValidationOk = this.validateConfigureModule();
      if (!isValidationOk) {
        return;
      }

      this.loading.configureModule = true;
      const taskAction = "configure-module";
      const eventId = this.getUuid();

      // register to task error
      this.core.$root.$once(
        `${taskAction}-aborted-${eventId}`,
        this.configureModuleAborted
      );

      // register to task validation
      this.core.$root.$once(
        `${taskAction}-validation-failed-${eventId}`,
        this.configureModuleValidationFailed
      );

      // register to task completion
      this.core.$root.$once(
        `${taskAction}-completed-${eventId}`,
        this.configureModuleCompleted
      );

      const res = await to(
        this.createModuleTaskForApp(this.instanceName, {
          action: taskAction,
          data: {
            host: this.host,
            lets_encrypt: this.letsEncrypt,
            allow_registration: this.allowRegistration,
            turn_enabled: this.turnEnabled,
            ice_servers: this.iceServers,
            livekit_enabled: this.livekitEnabled,
            storage_limit_gb: parseInt(this.storageLimitGb, 10) || 0,
            livekit_url: this.livekitUrl,
            livekit_api_key: this.livekitApiKey,
            livekit_api_secret: this.livekitApiSecret,
          },
          extra: {
            title: this.$t("settings.configure_instance", {
              instance: this.instanceName,
            }),
            description: this.$t("common.processing"),
            eventId,
          },
        })
      );
      const err = res[0];

      if (err) {
        console.error(`error creating task ${taskAction}`, err);
        this.error.configureModule = this.getErrorMessage(err);
        this.loading.configureModule = false;
        return;
      }
    },
    configureModuleAborted(taskResult, taskContext) {
      console.error(`${taskContext.action} aborted`, taskResult);
      this.error.configureModule = this.$t("error.generic_error");
      this.loading.configureModule = false;
    },
    configureModuleCompleted() {
      this.loading.configureModule = false;

      // reload configuration
      this.getConfiguration();
    },
  },
};
</script>

<style scoped lang="scss">
@import "../styles/carbon-utils";
</style>
