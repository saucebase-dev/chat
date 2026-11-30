/*
 * The features as one ruled grid: three cells, then two wide ones, each its words above a
 * drawing of the thing. Thin rules part the cells; no panels, no grounds.
 */
import { ChatHistory } from './art/ChatHistory';
import { ImageCard } from './art/ImageCard';
import { ModelPicker } from './art/ModelPicker';
import { ReplyStream } from './art/ReplyStream';
import { ToolPills } from './art/ToolPills';
import { FeatureCell } from './FeatureCell';

export function FeatureGrid() {
    return (
        <div className="border-border grid grid-cols-6 border-t border-l">
            <FeatureCell
                id="streaming"
                title="Answers you can read as they arrive"
                text="Replies stream in word by word, so you start reading before the assistant has finished writing."
            >
                <ReplyStream />
            </FeatureCell>
            <FeatureCell
                id="tools"
                title="Tools that do the legwork"
                text="The assistant searches the web with your AI provider’s own search and reads your profile, plan and limits when a question is about you."
            >
                <ToolPills />
            </FeatureCell>
            <FeatureCell
                id="images"
                title="Images, right in the chat"
                text="Ask for a picture and it is generated and shown inline, under the question that asked for it."
            >
                <ImageCard />
            </FeatureCell>
            <FeatureCell
                id="models"
                title="The models your admin chooses"
                text="Admins set each provider’s key, the models people can pick and extra instructions for the assistant, all in the admin panel."
                wide
            >
                <ModelPicker />
            </FeatureCell>
            <FeatureCell
                id="history"
                className="sm:max-lg:col-span-6"
                title="Every chat, kept and named"
                text="Each conversation is saved and given a title of its own, so the one you need is in the sidebar when you come back."
                wide
            >
                <ChatHistory />
            </FeatureCell>
        </div>
    );
}
