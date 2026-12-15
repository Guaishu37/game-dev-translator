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

        private const int PageSize = 40;
        private Entry[] entries;
        private string query = "", error;
        private bool showAll;
        private Vector2 scroll;

        [MenuItem("Tools/GameLex")]
        public static void Open()
        {
            GetWindow<GameLexWindow>("译游 GameLex").Show();
        }

        private string ResolveCatalogPath()
        {
            MonoScript script = MonoScript.FromScriptableObject(this);
            if (script != null)
            {
                string scriptPath = AssetDatabase.GetAssetPath(script);
                if (!string.IsNullOrEmpty(scriptPath))
                {
                    string projectRoot = Path.GetDirectoryName(Application.dataPath);
                    string dir = Path.GetDirectoryName(scriptPath);
                    if (!string.IsNullOrEmpty(projectRoot) && !string.IsNullOrEmpty(dir))
                    {
                        string candidate = Path.Combine(projectRoot, dir, "GameLex.json");
                        if (File.Exists(candidate)) return candidate;
                    }
                }
            }
            return Path.Combine(Application.dataPath, "Editor/GameLex/GameLex.json");
        }

        private void OnEnable()
        {
            try
            {
                string path = ResolveCatalogPath();
                entries = JsonUtility.FromJson<Catalog>(File.ReadAllText(path, Encoding.UTF8)).entries;
                if (entries == null || entries.Length == 0) throw new InvalidDataException();
                error = null;
            }
            catch (Exception)
            {
                error = "无法读取 GameLex.json。请确认它与 GameLexWindow.cs 位于同一目录（默认 Assets/Editor/GameLex/）。";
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
            if (next != query) { scroll = Vector2.zero; showAll = false; query = next; }
            string needle = query.Trim();
            int total = 0, shown = 0;
            int limit = showAll ? int.MaxValue : PageSize;
            scroll = EditorGUILayout.BeginScrollView(scroll);
            foreach (Entry term in entries)
            {
                if (term.search.IndexOf(needle, StringComparison.OrdinalIgnoreCase) < 0) continue;
                total++;
                if (shown >= limit) continue;
                shown++;
                EditorGUILayout.BeginVertical(EditorStyles.helpBox);
                GUILayout.Label(term.zh + " · " + term.en, EditorStyles.boldLabel);
                GUILayout.Label(term.summary + "\n" + term.detail, EditorStyles.wordWrappedLabel);
                GUILayout.Label(term.engine, EditorStyles.wordWrappedLabel);
                EditorGUILayout.BeginHorizontal();
                if (GUILayout.Button("复制 Unity 检索词")) EditorGUIUtility.systemCopyBuffer = term.engine;
                if (GUILayout.Button("查看演示 ↗") && Regex.IsMatch(term.id, "^[a-z0-9]+$"))
                    Application.OpenURL("https://guaishu37.github.io/game-dev-translator/#term/" + term.id);
                EditorGUILayout.EndHorizontal();
                EditorGUILayout.EndVertical();
            }
            if (total == 0) GUILayout.Label("没有匹配项。试试 IK 或 二段跳。");
            else if (total > shown)
            {
                EditorGUILayout.HelpBox("当前显示前 " + shown + " / " + total + " 条，输入关键词缩小范围。", MessageType.Info);
                if (GUILayout.Button("展开全部 " + total + " 条")) showAll = true;
            }
            EditorGUILayout.EndScrollView();
        }
    }
}
