// Place in Assets/Editor/GameLex with GameLex.json.
using System;
using System.IO;
using System.Text;
using System.Text.RegularExpressions;
using UnityEngine;
using UnityEditor;

namespace GameLex
{
    public sealed class GameLexWindow : EditorWindow
    {
        [Serializable] private class Catalog { public Entry[] entries = null; }
        [Serializable] private class Entry
        {
            public string id = "", zh = "", en = "", summary = "", detail = "", engine = "", search = "";
        }

        private Entry[] entries;
        private string query = "", error;
        private Vector2 scroll;

        [MenuItem("Tools/GameLex")]
        public static void Open()
        {
            GetWindow<GameLexWindow>("译游 GameLex").Show();
        }

        private void OnEnable()
        {
            try
            {
                string path = Path.Combine(Application.dataPath, "Editor/GameLex/GameLex.json");
                entries = JsonUtility.FromJson<Catalog>(File.ReadAllText(path, Encoding.UTF8)).entries;
                if (entries == null || entries.Length == 0) throw new InvalidDataException();
                error = null;
            }
            catch (Exception)
            {
                error = "无法读取 Assets/Editor/GameLex/GameLex.json。请检查安装位置和词库版本。";
            }
        }

        private void OnGUI()
        {
            if (error != null)
            {
                EditorGUILayout.HelpBox(error, MessageType.Warning);
                if (GUILayout.Button("重试")) OnEnable();
                return;
            }
            string next = EditorGUILayout.TextField("搜中英文名或别名", query);
            if (next != query) { scroll = Vector2.zero; query = next; }
            string needle = query.Trim();
            int count = 0;
            scroll = EditorGUILayout.BeginScrollView(scroll);
            foreach (Entry term in entries)
            {
                if (term.search.IndexOf(needle, StringComparison.OrdinalIgnoreCase) < 0) continue;
                count++;
                EditorGUILayout.BeginVertical(EditorStyles.helpBox);
                GUILayout.Label(term.zh + " · " + term.en, EditorStyles.boldLabel);
                GUILayout.Label(term.summary + term.detail, EditorStyles.wordWrappedLabel);
                GUILayout.Label(term.engine, EditorStyles.wordWrappedLabel);
                EditorGUILayout.BeginHorizontal();
                if (GUILayout.Button("复制 Unity 检索词")) EditorGUIUtility.systemCopyBuffer = term.engine;
                if (GUILayout.Button("查看演示 ↗") && Regex.IsMatch(term.id, "^[a-z0-9]+$"))
                    Application.OpenURL("https://guaishu37.github.io/game-dev-translator/#term/" + term.id);
                EditorGUILayout.EndHorizontal();
                EditorGUILayout.EndVertical();
            }
            if (count == 0) GUILayout.Label("没有匹配项。试试 IK 或 二段跳。");
            EditorGUILayout.EndScrollView();
        }
    }
}
