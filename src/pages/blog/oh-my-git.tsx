import React, { FunctionComponent } from "react"

import Layout from "@atoms/layout/layout"
import SEO from "@atoms/seo/seo"
import { posts } from "@data/blog"
import { LocationPropType } from "../../helpers/types"
import styles from "../../components/post/postSingle.module.css"
import figureStyles from "../../components/block-content/index.module.css"

const OhMyGitPage: FunctionComponent<LocationPropType> = ({ location }) => {
  const post = posts[0]

  return (
    <Layout location={location}>
      <SEO
        title={post.title}
        description={post.excerpt}
        path="/blog/oh-my-git/"
        type="article"
        publishedAt={post.publishedAt}
      />
      <article className={styles.wrapper}>
        <header>
          <h1>{post.title}</h1>
          <p>{post.publishedAt}</p>
        </header>
        <figure className={figureStyles.postFigure}>
          <img src={post.image} alt={post.imageAlt} />
        </figure>
        <p>
          Git, a newly developer's worst enemy, an experienced developer's best
          friend. I remember when I first started writing code and my cousin
          dropped the Git-bomb. After a few agonising weeks trying to understand
          and use it correctly I started smelling the power has.
        </p>
        <h2>What is Git?</h2>
        <p>
          Git is a free and open source distributed version-control system for
          tracking changes in source code during software development. It is
          designed to keep track of projects and files as they change over time
          and coordinating work among developers. It stores project deltas
          called commits that together build a snapshot of the latest source
          code. Its goals include speed, data integrity and support for
          distributed, non-linear workflows.
        </p>
        <p>
          In other words it keeps a history of the steps written to end up with
          the latest solution.
        </p>
        <p>
          This was a little introduction about Git. This post is not meant to
          teach you the ways of Git, - for that I would refer you to the git
          documentation- but more to show some important commands to ensure a
          clean git history.
        </p>
        <h2>Gitting into business</h2>
        <h3>Basic Commands</h3>
        <p>Check the state of the working directory since previous commit</p>
        <pre>
          <code>{`% git status`}</code>
        </pre>
        <p>Add changes in working directory to the staging area</p>
        <pre>
          <code>{`% git add`}</code>
        </pre>
        <p>Save your staged changes into your local repository</p>
        <pre>
          <code>{`% git commit`}</code>
        </pre>
        <p>
          Push your saved changes to your remote repository on GitHub, GitLab,
          ...
        </p>
        <pre>
          <code>{`% git push`}</code>
        </pre>
        <p>Pull changes from your remote repository to your local repo</p>
        <pre>
          <code>{`% git pull`}</code>
        </pre>
        <p>List local branches and see highlighted acitve branch</p>
        <pre>
          <code>{`% git branch`}</code>
        </pre>
        <p>Switch to a different branch</p>
        <pre>
          <code>{`% git checkout <BRANCH_NAME>`}</code>
        </pre>
        <p>Merge multiple branches into the active branch</p>
        <pre>
          <code>{`% git merge`}</code>
        </pre>
        <p>
          Change the base of your branch from one commit to another making it
          appear as if you'd created your branch from a different commit
        </p>
        <pre>
          <code>{`% git rebase`}</code>
        </pre>
        <h3>Clean workflow</h3>
        <p>
          Scenario 1: Let's say you're on branch feat-button which is branched
          of the master branch. You have commited a new commit, pushed it to the
          remote repository and you want to create a pull request to merge your
          lasted changes to the remote master branch. You notice your branch is
          a few commits behind, because another developer has already merged his
          changes to master.
        </p>
        <p>From your local branch:</p>
        <pre>
          <code>{`% git checkout master
% git pull
% git checkout -        # will checkout to previous acitve branch
% git rebase -          # will rebase previous active branch
% git push -f           # will force push to remote`}</code>
        </pre>
        <p>
          Scenario 2: You're on branch feat-button which is branched of the
          master branch. You have commited a new commit, pushed it to the remote
          repository and you notice you created a little typo. You want to fix
          this without adding more commits to the history.
        </p>
        <p>You fix the type and then from your local branch:</p>
        <pre>
          <code>{`% git add ./path-to-file.js
% git commit --amend --no-edit --no-verify
% git push -f`}</code>
        </pre>
      </article>
    </Layout>
  )
}

export default OhMyGitPage
