use gasho_plugin::PluginError;
use gasho_plugin::daemon::DaemonPlugin;
use gasho_plugin::tree::{NodeRef, Tree, UiEvent};
use gasho_plugin::view::{Context, Screen, View};

const REQUESTS: &[&str] = &[
    "テストを実行して",
    "変更点を説明して",
];

struct Buttons {
    context: Context,
}

impl View for Buttons {
    fn new(_instance: String, context: Context) -> Self {
        Self { context }
    }

    fn render<'t>(&self, t: &'t Tree) -> NodeRef<'t> {
        t.row(REQUESTS.iter().map(|text| t.button(*text, *text)))
    }

    async fn handle(
        &self,
        event: UiEvent,
        screen: Screen,
    ) -> Result<(), PluginError> {
        let Some(to) = self.context.get().session.clone() else {
            return Ok(());
        };
        screen.send_input(&to.machine, &to.id, &event.action)
    }
}

struct Requests;

impl DaemonPlugin for Requests {
    type View = Buttons;
}

gasho_plugin::daemon_plugin!(Requests);
